import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ErrorModelSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'Error code displayed in case of a failure',
        examples: ['method_not_allowed'],
      }),
    ),
    message: Type.String({
      description: 'Readable message associated to the failure',
      examples: ['POST Method is not allowed on this path'],
    }),
  },
  { ref: 'errorModel' },
)

export type ErrorModel = Static<typeof ErrorModelSchema>

export const GetSsoTokenSchema = Type.Object(
  {
    token: Type.String({
      description: 'Session token, it will remain valid for 15 days.',
      examples: ['ede520dxxxxxxxxxxxx76d631fba2'],
    }),
  },
  { ref: 'getSsoToken' },
)

export type GetSsoToken = Static<typeof GetSsoTokenSchema>

export const InviteuserSchema = Type.Object(
  {
    all_features_access: Type.Union([Type.Literal(true), Type.Literal(false)], {
      description: 'All access to the features',
      examples: [true],
    }),
    email: Type.String({
      format: 'email',
      description: 'Email address for the organization',
      examples: ['inviteuser@example.com'],
    }),
    privileges: Type.Array(
      Type.Object(
        {
          feature: Type.Optional(
            Type.Union(
              [
                Type.Literal('email_campaigns'),
                Type.Literal('sms_campaigns'),
                Type.Literal('contacts'),
                Type.Literal('templates'),
                Type.Literal('workflows'),
                Type.Literal('landing_pages'),
                Type.Literal('transactional_emails'),
                Type.Literal('smtp_api'),
                Type.Literal('user_management'),
                Type.Literal('sales_platform'),
                Type.Literal('phone'),
                Type.Literal('conversations'),
                Type.Literal('senders_domains_dedicated_ips'),
                Type.Literal('push_notifications'),
                Type.Literal('companies'),
              ],
              { description: 'Feature name', examples: ['email_campaigns'] },
            ),
          ),
          permissions: Type.Optional(
            Type.Array(
              Type.Union(
                [
                  Type.Literal('create_edit_delete'),
                  Type.Literal('send_schedule_suspend'),
                  Type.Literal('view'),
                  Type.Literal('import'),
                  Type.Literal('export'),
                  Type.Literal('list_and_attributes'),
                  Type.Literal('forms'),
                  Type.Literal('activate_deactivate'),
                  Type.Literal('activate_deactivate_pause'),
                  Type.Literal('settings'),
                  Type.Literal('schedule_pause'),
                  Type.Literal('all'),
                  Type.Literal('logs'),
                  Type.Literal('access'),
                  Type.Literal('assign'),
                  Type.Literal('configure'),
                  Type.Literal('create_edit_deals'),
                  Type.Literal('delete_deals'),
                  Type.Literal('manage_others_deals_tasks'),
                  Type.Literal('manage_owned_companies'),
                  Type.Literal('manage_others_companies'),
                  Type.Literal('reports'),
                  Type.Literal('senders_management'),
                  Type.Literal('domains_management'),
                  Type.Literal('dedicated_ips_management'),
                  Type.Literal('send'),
                  Type.Literal('smtp'),
                  Type.Literal('api_keys'),
                  Type.Literal('authorized_ips'),
                  Type.Literal('none'),
                ],
                { examples: ["'create_edit_delete', 'send_schedule_suspend'"] },
              ),
              { description: 'Permissions for a given feature' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
  },
  { ref: 'inviteuser' },
)

export type Inviteuser = Static<typeof InviteuserSchema>

export const GetWebhookSchema = Type.Object(
  {
    auth: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Authentication header to be send with the webhook requests',
          examples: [{ token: 'test-auth-token1234', type: 'bearer' }],
        },
      ),
    ),
    batched: Type.Optional(
      Type.Boolean({
        description: 'Batching configuration of the webhook, we send batched webhooks if its\ntrue',
        examples: [true],
      }),
    ),
    createdAt: Type.String({
      description: 'Creation UTC date-time of the webhook (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      examples: ['2016-12-01T12:50:00Z'],
    }),
    description: Type.String({
      description: 'Description of the webhook',
      examples: ['Webhook triggered on campaign openings'],
    }),
    events: Type.Array(
      Type.String({
        description: 'Events which will trigger the webhook when they occure',
        examples: ['opens,clicks'],
      }),
    ),
    headers: Type.Optional(
      Type.Array(
        Type.Object(
          {},
          {
            description: 'Headers send with the requests to the webhook',
            examples: [{ key: 'cf-secret', value: 'test-header-value' }],
          },
        ),
      ),
    ),
    id: Type.Integer({ description: 'ID of the webhook', examples: [654] }),
    modifiedAt: Type.String({
      description: 'Last modification UTC date-time of the webhook (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      examples: ['2017-05-12T13:15:00Z'],
    }),
    type: Type.Union(
      [Type.Literal('marketing'), Type.Literal('transactional'), Type.Literal('inbound')],
      {
        description: 'Type of webhook (marketing, transactional, or inbound)',
        examples: ['marketing'],
      },
    ),
    domain: Type.Optional(
      Type.String({
        description: 'Inbound domain of the webhook, only returned for inbound type webhooks',
        examples: ['example.com'],
      }),
    ),
    url: Type.String({
      description: 'URL of the webhook',
      examples: ['http://requestb.in/173lyyx1'],
    }),
  },
  { ref: 'getWebhook' },
)

export type GetWebhook = Static<typeof GetWebhookSchema>

export const ConsentGroupItemSchema = Type.Object(
  {
    id: Type.Integer({ description: 'ID of the consent group', examples: [42] }),
    status: Type.Union([Type.Literal('subscribed'), Type.Literal('unsubscribed')], {
      description: "The contact's subscription status within this consent group",
      examples: ['subscribed'],
    }),
  },
  {
    ref: 'ConsentGroupItem',
    description: "A contact's membership status in a single consent group.",
  },
)

export type ConsentGroupItem = Static<typeof ConsentGroupItemSchema>

export const GetContactDetailsSchema = Type.Object(
  {
    attributes: Type.Object(
      {},
      {
        description: 'Set of attributes of the contact',
        examples: [{ email: 'joe@example.com', name: 'Joe' }],
      },
    ),
    createdAt: Type.String({
      description: 'Creation UTC date-time of the contact (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      examples: ['2017-05-12T12:30:00Z'],
    }),
    email: Type.Optional(
      Type.String({
        format: 'email',
        description: 'Email address of the contact for which you requested the details',
        examples: ['john.smith@example.com'],
      }),
    ),
    emailBlacklisted: Type.Boolean({
      description: 'Blacklist status for email campaigns (true=blacklisted, false=not blacklisted)',
      examples: [false],
    }),
    id: Type.Integer({
      description: 'ID of the contact for which you requested the details',
      examples: [32],
    }),
    listIds: Type.Array(Type.Integer({ description: 'List(s) in which the contact is included' })),
    listUnsubscribed: Type.Optional(
      Type.Array(
        Type.Integer({
          description:
            'List(s) in which the contact is included (only available if unsubscription per list is activated for the account)',
        }),
      ),
    ),
    modifiedAt: Type.String({
      description: 'Last modification UTC date-time of the contact (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      examples: ['2017-05-12T12:30:00Z'],
    }),
    smsBlacklisted: Type.Boolean({
      description: 'Blacklist status for SMS campaigns (true=blacklisted, false=not blacklisted)',
      examples: [true],
    }),
    whatsappBlacklisted: Type.Boolean({
      description:
        'Blacklist status for WhatsApp campaigns (true=blacklisted, false=not blacklisted)',
      examples: [false],
    }),
    consentGroups: Type.Optional(
      Type.Array(ConsentGroupItemSchema, {
        description:
          'Consent groups the contact belongs to, with their subscription status. Only present when the Consent Groups feature is enabled for your account.',
      }),
    ),
  },
  { ref: 'getContactDetails' },
)

export type GetContactDetails = Static<typeof GetContactDetailsSchema>

export const GetContactsSchema = Type.Object(
  {
    contacts: Type.Array(GetContactDetailsSchema),
    count: Type.Integer({ description: 'Number of contacts', examples: [17655] }),
  },
  { ref: 'getContacts' },
)

export type GetContacts = Static<typeof GetContactsSchema>

export const ContactErrorModelSchema = Type.Object(
  {
    code: Type.Union(
      [
        Type.Literal('invalid_parameter'),
        Type.Literal('missing_parameter'),
        Type.Literal('document_not_found'),
        Type.Literal('account_in_process'),
        Type.Literal('duplicate_parameter'),
        Type.Literal('method_not_allowed'),
        Type.Literal('out_of_range'),
      ],
      {
        description: 'Error code displayed in case of a failure',
        examples: ['duplicate_parameter'],
      },
    ),
    message: Type.String({
      description: 'Readable message associated to the failure',
      examples: ['email is already associated with another Contact'],
    }),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Additional information about the error',
          examples: [{ duplicate_identifiers: ['email'] }],
        },
      ),
    ),
  },
  { ref: 'contactErrorModel' },
)

export type ContactErrorModel = Static<typeof ContactErrorModelSchema>

export const GetFolderSchema = Type.Object(
  {
    id: Type.Integer({ description: 'ID of the folder', examples: [2] }),
    name: Type.String({ description: 'Name of the folder', examples: ['Magento Customers'] }),
    totalBlacklisted: Type.Integer({
      description: 'Number of blacklisted contacts in the folder',
      examples: [32],
    }),
    totalSubscribers: Type.Integer({
      description: 'Number of contacts in the folder',
      examples: [19777],
    }),
    uniqueSubscribers: Type.Integer({
      description: 'Number of unique contacts in the folder',
      examples: [16222],
    }),
  },
  { ref: 'getFolder' },
)

export type GetFolder = Static<typeof GetFolderSchema>

export const CreateUpdateFolderSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Name of the folder', examples: ['Wordpress Contacts'] }),
    ),
  },
  { ref: 'createUpdateFolder' },
)

export type CreateUpdateFolder = Static<typeof CreateUpdateFolderSchema>

export const GetListSchema = Type.Object(
  {
    id: Type.Integer({ description: 'ID of the list', examples: [23] }),
    name: Type.String({ description: 'Name of the list', examples: ['Magento Customers - EN'] }),
    totalBlacklisted: Type.Integer({
      description: 'Number of blacklisted contacts in the list',
      examples: [13],
    }),
    totalSubscribers: Type.Integer({
      description: 'Number of contacts in the list',
      examples: [1776],
    }),
    uniqueSubscribers: Type.Integer({
      description: 'Number of unique contacts in the list',
      examples: [1789],
    }),
  },
  { ref: 'getList' },
)

export type GetList = Static<typeof GetListSchema>

export const GetCampaignStatsSchema = Type.Object(
  {
    appleMppOpens: Type.Integer({
      description: 'Numbers of times your email has been opened automatically through Apple MPP.',
      examples: [10],
    }),
    clickers: Type.Integer({
      description: 'Number of total clicks for the campaign',
      examples: [2665],
    }),
    complaints: Type.Integer({
      description: 'Number of complaints (Spam reports) for the campaign',
      examples: [1],
    }),
    deferred: Type.Optional(
      Type.Integer({ description: 'Number of deferred emails for the campaign', examples: [30] }),
    ),
    delivered: Type.Integer({
      description: 'Number of delivered emails for the campaign',
      examples: [19765],
    }),
    estimatedViews: Type.Optional(
      Type.Integer({
        description:
          'Rate of recipients without any privacy protection option enabled in their email client, applied to all delivered emails',
        examples: [560],
      }),
    ),
    hardBounces: Type.Integer({
      description: 'Number of hard bounces for the campaign',
      examples: [87],
    }),
    listId: Type.Optional(
      Type.Integer({
        description:
          'List Id of email campaign (only in case of get email campaign(s)(not for global stats))',
        examples: [2],
      }),
    ),
    opensRate: Type.Number({
      description:
        'Percentage of recipients who open the email out of your total number of recipients. Depending on your Campaign settings, they may include Apple MPP opens.',
      examples: [29.54],
    }),
    returnBounce: Type.Optional(
      Type.Integer({
        description: 'Total number of non-delivered campaigns for a particular campaign id.',
        examples: [5],
      }),
    ),
    sent: Type.Integer({
      description: 'Number of sent emails for the campaign',
      examples: [19887],
    }),
    softBounces: Type.Integer({
      description: 'Number of softbounce for the campaign',
      examples: [100],
    }),
    trackableViews: Type.Integer({
      description:
        'Recipients without any privacy protection option enabled in their email email client',
      examples: [5661],
    }),
    trackableViewsRate: Type.Optional(
      Type.Number({
        description:
          'Rate of recipients without any privacy protection option enabled in their email client',
        examples: [23.45],
      }),
    ),
    uniqueClicks: Type.Integer({
      description: 'Number of unique clicks for the campaign',
      examples: [2300],
    }),
    uniqueViews: Type.Integer({
      description: 'Number of unique openings for the campaign',
      examples: [7779],
    }),
    unsubscriptions: Type.Integer({
      description: 'Number of unsubscription for the campaign',
      examples: [2],
    }),
    viewed: Type.Integer({ description: 'Number of openings for the campaign', examples: [8999] }),
  },
  { ref: 'getCampaignStats' },
)

export type GetCampaignStats = Static<typeof GetCampaignStatsSchema>

export const PostContactInfoSchema = Type.Object(
  {
    contacts: Type.Object({
      failure: Type.Optional(
        Type.Union([
          Type.Array(
            Type.String({
              format: 'email',
              description:
                "Email addresses which can not be imported/removed, could be already in/out list and/or doesn't exist",
              examples: ['jeff32@example.com, jim56@example.com'],
            }),
          ),
          Type.Array(
            Type.Integer({
              description:
                "IDs which can not be imported/removed, could be already in/out list and/or doesn't exist",
              examples: ['5, 6'],
            }),
          ),
        ]),
      ),
      processId: Type.Optional(
        Type.Integer({
          description:
            'Id of the process created to remove contacts from list when user opts for "all" option.',
          examples: [78],
        }),
      ),
      success: Type.Optional(
        Type.Union([
          Type.Array(
            Type.String({
              format: 'email',
              description: 'Email addresses which are successfully imported/removed',
            }),
            { examples: ['jeff32@example.com, jim56@example.com'] },
          ),
          Type.Array(Type.Integer({ description: 'IDs which are successfully imported/removed' }), {
            examples: ['1, 2'],
          }),
        ]),
      ),
      total: Type.Optional(
        Type.Integer({
          description:
            'Displays the count of total number of contacts removed from list when user opts for "all" option.',
          examples: [27],
        }),
      ),
    }),
  },
  { ref: 'postContactInfo' },
)

export type PostContactInfo = Static<typeof PostContactInfoSchema>

export const ConsentGroupSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Unique identifier for the consent group', examples: [1] }),
    name: Type.String({
      description: 'Display name of the consent group',
      examples: ['Newsletter EU'],
    }),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the consent group',
        examples: ['Consent group for EU newsletter subscribers'],
      }),
    ),
    signupMode: Type.Union([Type.Literal('manual'), Type.Literal('automatic')], {
      description:
        'Controls how contacts are added to the group. `manual` — contacts are added explicitly via the API. `automatic` — contacts are added automatically at signup.',
      examples: ['manual'],
    }),
    contactsCount: Type.Integer({
      description: 'Number of contacts currently in this consent group',
      examples: [1234],
    }),
    isDefault: Type.Boolean({
      description: 'Whether this is a system-created default consent group',
      examples: [false],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'UTC date-time when the consent group was created (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      examples: ['2024-01-15T10:00:00Z'],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description:
        'UTC date-time when the consent group was last updated (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      examples: ['2024-06-01T08:30:00Z'],
    }),
  },
  {
    ref: 'ConsentGroup',
    description: 'A consent group representing a category of contact opt-in/opt-out preferences.',
  },
)

export type ConsentGroup = Static<typeof ConsentGroupSchema>

export const ConsentGroupsListResponseSchema = Type.Object(
  {
    consentGroups: Type.Array(ConsentGroupSchema, {
      description: 'List of consent groups matching the filter',
    }),
    total: Type.Integer({
      description: 'Total number of consent groups matching the filter',
      examples: [5],
    }),
    limit: Type.Integer({ description: 'Maximum number of results returned', examples: [10] }),
    offset: Type.Integer({ description: 'Number of results skipped', examples: [0] }),
  },
  { ref: 'ConsentGroupsListResponse', description: 'Paginated list of consent groups.' },
)

export type ConsentGroupsListResponse = Static<typeof ConsentGroupsListResponseSchema>

export const CreateConsentGroupRequestSchema = Type.Object(
  {
    name: Type.String({
      description: 'Unique name for the consent group (max 255 characters)',
      examples: ['Newsletter EU'],
    }),
    description: Type.Optional(
      Type.String({
        description: 'Optional description (max 500 characters)',
        examples: ['Consent group for EU newsletter subscribers'],
      }),
    ),
    signupMode: Type.Union([Type.Literal('manual'), Type.Literal('automatic')], {
      description:
        'Controls how contacts are added to the group. `manual` — contacts are added explicitly via the API. `automatic` — contacts are added automatically at signup.',
      examples: ['manual'],
    }),
    listIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Optional list of contact list IDs. Contacts from these lists will be copied once into this consent group at creation time.',
      }),
    ),
  },
  { ref: 'CreateConsentGroupRequest', description: 'Request body for creating a consent group.' },
)

export type CreateConsentGroupRequest = Static<typeof CreateConsentGroupRequestSchema>

export const UpdateConsentGroupRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'New name for the consent group (max 255 characters)' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'New description (max 500 characters)' }),
    ),
    signupMode: Type.Optional(
      Type.Union([Type.Literal('manual'), Type.Literal('automatic')], {
        description: 'New signup mode',
      }),
    ),
  },
  {
    ref: 'UpdateConsentGroupRequest',
    minProperties: 1,
    description: 'Request body for updating a consent group. At least one field must be provided.',
  },
)

export type UpdateConsentGroupRequest = Static<typeof UpdateConsentGroupRequestSchema>

export const ConversationsMessageSchema = Type.Object(
  {
    agentId: Type.Optional(
      Type.String({
        description:
          'ID of the agent on whose behalf the message was sent (only in messages sent by an agent).',
        examples: ['d9nKoegKSjmCtyK78'],
      }),
    ),
    agentName: Type.Optional(
      Type.String({
        description:
          'Agent’s name as displayed to the visitor. Only in the messages sent by an agent.',
        examples: ['Liz'],
      }),
    ),
    agentUserpic: Type.Optional(
      Type.String({
        description: 'Only set if the agent has uploaded a profile picture.',
        examples: ['https://www.brevo.com/'],
      }),
    ),
    attachments: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.Optional(Type.String({ description: 'The name of the file.' })),
          link: Type.Optional(Type.String({ description: 'The URL of the file.' })),
          mimeType: Type.Optional(Type.String({ description: 'The MIME type of the file.' })),
          isImage: Type.Optional(Type.Boolean({ description: '`true` for images.' })),
          isSticker: Type.Optional(Type.Boolean({ description: '`true` for sticker files.' })),
          isInline: Type.Optional(Type.Boolean({ description: '`true` for inline files.' })),
          inlineId: Type.Optional(Type.String({ description: 'The ID of the inline file.' })),
          size: Type.Optional(Type.Integer({ description: 'The size of the file in bytes.' })),
          imageInfo: Type.Optional(
            Type.Object(
              {
                width: Type.Optional(
                  Type.Integer({ minimum: 0, description: 'Width of the image in pixels.' }),
                ),
                height: Type.Optional(
                  Type.Integer({ minimum: 0, description: 'Height of the image in pixels.' }),
                ),
                previewLink: Type.Optional(
                  Type.String({ description: 'URL of the image preview.' }),
                ),
              },
              { description: 'Image information (only present for image files).' },
            ),
          ),
          isAllowedFileType: Type.Optional(
            Type.Boolean({ description: 'Whether the file extension is allowed for download.' }),
          ),
        }),
        { description: 'An array of file attachments.' },
      ),
    ),
    bcc: Type.Optional(
      Type.Array(
        Type.Object({ email: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
        {
          description:
            'An array containing details of the blind carbon copy (BCC) recipients (applicable only to messages in email threads).',
        },
      ),
    ),
    cc: Type.Optional(
      Type.Array(
        Type.Object({ email: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
        {
          description:
            'An array containing details of the carbon copy (CC) recipients (applicable only to messages in email threads).',
        },
      ),
    ),
    createdAt: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'Timestamp in milliseconds.',
        examples: [1470222622433],
      }),
    ),
    file: Type.Optional(
      Type.Object({
        name: Type.Optional(
          Type.String({ description: 'Name of the file.', examples: ['conversations.png'] }),
        ),
        link: Type.Optional(
          Type.String({
            description: 'URL of the file.',
            examples: ['https://ucarecdn.com/cee5c10c-8302-45c1-b1fb-43860ca941a9/'],
          }),
        ),
        mimeType: Type.Optional(Type.String({ description: 'MIME type of the file.' })),
        isImage: Type.Optional(
          Type.Boolean({ description: 'Whether the file is an image.', examples: [true] }),
        ),
        isSticker: Type.Optional(Type.Boolean({ description: 'Whether the file is a sticker.' })),
        isInline: Type.Optional(Type.Boolean({ description: 'Whether the file is inline.' })),
        inlineId: Type.Optional(Type.String({ description: 'The ID of the inline file.' })),
        size: Type.Optional(
          Type.Integer({ minimum: 0, description: 'Size in bytes.', examples: [15538] }),
        ),
        imageInfo: Type.Optional(
          Type.Object(
            {
              width: Type.Optional(
                Type.Integer({
                  minimum: 0,
                  description: 'Width of the image in pixels.',
                  examples: [1129],
                }),
              ),
              height: Type.Optional(
                Type.Integer({
                  minimum: 0,
                  description: 'Height of the image in pixels.',
                  examples: [525],
                }),
              ),
              previewLink: Type.Optional(
                Type.String({
                  description: 'URL of the image preview.',
                  examples: [
                    'https://ucarecdn.com/03cd56cd-1de9-4f65-996d-08afdf27fa1b/-/preview/800x800/-/quality/better/',
                  ],
                }),
              ),
            },
            { description: 'Image info, present when the file is an image.' },
          ),
        ),
        isAllowedFileType: Type.Optional(
          Type.Boolean({ description: 'Whether the file extension is allowed for download.' }),
        ),
      }),
    ),
    forwardedToSourceStatus: Type.Optional(
      Type.Object(
        { error: Type.Optional(Type.String()), isSuccess: Type.Optional(Type.Boolean()) },
        { description: 'Status of the message forwarding to the source.' },
      ),
    ),
    from: Type.Optional(
      Type.Object(
        { email: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
        {
          description:
            'An object containing details about the email sender (applicable only to messages in email threads).',
        },
      ),
    ),
    html: Type.Optional(
      Type.String({
        description: 'The HTML content of the message.',
        examples: ['Good morning!<br>How can I help you?'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Message ID. It can be used for further manipulations with the message.',
        examples: ['eYBEm3gq3zc5ayE2g'],
      }),
    ),
    integrations: Type.Optional(Type.Object({}, { description: 'Integration details.' })),
    isBot: Type.Optional(
      Type.Boolean({ description: '`true` for automated messages generated by an AI bot.' }),
    ),
    isMissed: Type.Optional(
      Type.Boolean({ description: '`true` for missed and offline messages.', examples: [false] }),
    ),
    isMissedByVisitor: Type.Optional(
      Type.Boolean({
        description: '`true` for unread agent’s messages in finished chats.',
        examples: [false],
      }),
    ),
    isPushed: Type.Optional(
      Type.Boolean({ description: '`true` for pushed messages', examples: [true] }),
    ),
    isTrigger: Type.Optional(
      Type.Boolean({
        description:
          '`true` for automatic messages from “Targeted chats & triggers” and API (https://developers.brevo.com/docs/javascript-api-reference#sendautomessage)',
        examples: [false],
      }),
    ),
    rawUnsafeHtml: Type.Optional(
      Type.String({
        description: 'Unescaped HTML content of the message (may include unsafe HTML).',
        examples: ['Good morning!<br>How can I help you?'],
      }),
    ),
    receivedFrom: Type.Optional(
      Type.String({
        description:
          'In two-way integrations, messages sent via REST API can be marked with receivedFrom property and then filtered out when received in a webhook to avoid infinite loop.',
        examples: ['SuperAwesomeHelpdesk'],
      }),
    ),
    replyTo: Type.Optional(
      Type.Object(
        { email: Type.Optional(Type.String()), name: Type.Optional(Type.String()) },
        {
          description:
            'An object containing details of the reply-to email address (applicable only to messages in email threads).',
        },
      ),
    ),
    sourceMessageId: Type.Optional(
      Type.String({ description: 'The ID of the message assigned by the integration source.' }),
    ),
    subject: Type.Optional(
      Type.String({
        description:
          'The subject line of the email message (only for messages sent to email threads).',
        examples: ['Invitation to a meeting'],
      }),
    ),
    text: Type.Optional(
      Type.String({
        description: 'Message text or name of the attached file',
        examples: ['Good morning! How can I help you?'],
      }),
    ),
    to: Type.Optional(
      Type.Array(
        Type.Object({ email: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
        {
          description:
            'An array containing details of the recipients (applicable only to messages in email threads).',
        },
      ),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('agent'), Type.Literal('visitor')], {
        description: '`"agent"` for agents’ messages, `"visitor"` for visitors’ messages.',
        examples: ['agent'],
      }),
    ),
    isSentViaJsApi: Type.Optional(
      Type.Boolean({ description: '‘`true` if the message was sent via JavaScript API.’' }),
    ),
    messageType: Type.Optional(
      Type.String({
        description: 'The type of message content (e.g. for integration-specific message types).',
      }),
    ),
    isForward: Type.Optional(
      Type.Boolean({ description: '‘`true` if the message is a forwarded message.’' }),
    ),
    source: Type.Optional(Type.Object({}, { description: 'Source information for the message.' })),
    visitorId: Type.Optional(
      Type.String({ description: 'visitor’s ID', examples: ['kZMvWhf8npAu3H6qd57w2Hv6nh6rnxvg'] }),
    ),
  },
  { ref: 'ConversationsMessage', description: 'a Conversations message' },
)

export type ConversationsMessage = Static<typeof ConversationsMessageSchema>

export const GetCategoryDetailsSchema = Type.Object(
  {
    createdAt: Type.String({
      description: 'Creation UTC date-time of the category (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      examples: ['2017-05-12T12:30:00Z'],
    }),
    id: Type.String({
      description: 'Category ID for which you requested the details',
      examples: ['C11'],
    }),
    isDeleted: Type.Boolean({
      description: "category deleted from the shop's database",
      examples: [true],
    }),
    modifiedAt: Type.String({
      description: 'Last modification UTC date-time of the category (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      examples: ['2017-05-12T12:30:00Z'],
    }),
    name: Type.String({
      description: 'Name of the category for which you requested the details',
      examples: ['Electronics'],
    }),
    url: Type.Optional(
      Type.String({
        description: 'URL to the category',
        examples: ['http://mydomain.com/category/clothing'],
      }),
    ),
  },
  { ref: 'getCategoryDetails' },
)

export type GetCategoryDetails = Static<typeof GetCategoryDetailsSchema>

export const GetCouponCollectionSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'Datetime on which the collection was created.',
      examples: ['2023-01-06T05:03:47.053000000Z'],
    }),
    defaultCoupon: Type.String({
      description: 'The default coupon of the collection.',
      examples: ['10 OFF'],
    }),
    expirationDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Expiration date for the coupon collection in RFC3339 format.',
        examples: ['2024-01-01T00:00:00Z'],
      }),
    ),
    id: Type.String({
      description: 'The id of the collection.',
      examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
    }),
    name: Type.String({
      description: 'The name of the collection.',
      examples: ['SummerPromotions'],
    }),
    remainingCoupons: Type.Integer({
      description: 'Number of coupons that have not been sent yet.',
      examples: [5000],
    }),
    remainingCouponsAlert: Type.Optional(
      Type.Integer({
        description:
          'If present, an email notification is going to be sent when the total number of available coupons falls below the defined threshold.',
        examples: [5],
      }),
    ),
    remainingDaysAlert: Type.Optional(
      Type.Integer({
        description:
          'If present, an email notification is going to be sent the defined amount of days before to the expiration date.',
        examples: [5],
      }),
    ),
    totalCoupons: Type.Integer({
      description: 'Total number of coupons in the collection.',
      examples: [10000],
    }),
  },
  { ref: 'getCouponCollection' },
)

export type GetCouponCollection = Static<typeof GetCouponCollectionSchema>

export const ConversionSourceMetricsSchema = Type.Object(
  {
    averageBasket: Type.Number(),
    conversionSource: Type.Union([
      Type.Literal('email_campaign'),
      Type.Literal('sms_campaign'),
      Type.Literal('automation_workflow_email'),
      Type.Literal('automation_workflow_sms'),
    ]),
    id: Type.Number(),
    ordersCount: Type.Number(),
    revenue: Type.Number(),
  },
  { ref: 'ConversionSourceMetrics' },
)

export type ConversionSourceMetrics = Static<typeof ConversionSourceMetricsSchema>

export const OrderSchema = Type.Object(
  {
    amount: Type.Number({
      description:
        'Total amount of the order, including all shipping expenses, tax and the price of items.',
      examples: [308.42],
    }),
    billing: Type.Optional(
      Type.Object(
        {
          address: Type.Optional(
            Type.String({
              description: 'Full billing address.',
              examples: ['15 Somewhere Road, Brynmenyn'],
            }),
          ),
          city: Type.Optional(
            Type.String({ description: 'Exact city of the address.', examples: ['Basel'] }),
          ),
          country: Type.Optional(
            Type.String({ description: 'Billing country name.', examples: ['Canada'] }),
          ),
          countryCode: Type.Optional(
            Type.String({ description: 'Billing country 2-letter ISO code.', examples: ['CA'] }),
          ),
          paymentMethod: Type.Optional(
            Type.String({
              description: 'How the visitor will pay for the item(s), e.g. paypal, check, etc.',
              examples: ['PayPal'],
            }),
          ),
          phone: Type.Optional(
            Type.String({ description: 'Billing phone number.', examples: ['01559 032133'] }),
          ),
          postCode: Type.Optional(
            Type.String({ description: 'Postcode for delivery and billing.', examples: ['4052'] }),
          ),
          region: Type.Optional(
            Type.String({
              description: 'Exact region (state/province) for delivery and billing.',
              examples: ['Northwestern Switzerland'],
            }),
          ),
        },
        { description: 'Billing details of an order.' },
      ),
    ),
    coupons: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Coupons applied to the order. Stored case insensitive.',
        examples: [['EASTER15OFF']],
      }),
    ),
    createdAt: Type.String({
      description:
        'Event occurrence UTC date-time (YYYY-MM-DDTHH:mm:ssZ), when order is actually created.',
      examples: ['2021-07-29T20:59:23.383Z'],
    }),
    id: Type.String({ description: 'Unique ID of the order.', examples: ['14'] }),
    identifiers: Type.Optional(
      Type.Object(
        {
          email_id: Type.Optional(
            Type.String({
              description: 'Email of the contact associated with the order',
              examples: ['example@brevo.com'],
            }),
          ),
          ext_id: Type.Optional(
            Type.String({
              description: 'ext_id associated with the order',
              examples: ['ext_id_1'],
            }),
          ),
          loyalty_subscription_id: Type.Optional(
            Type.String({
              description: 'loyalty_subscription_id associated with the order',
              examples: ['loyalty_id_1'],
            }),
          ),
          phone_id: Type.Optional(
            Type.String({
              description: 'Phone number of the contact associated with the order',
              examples: ['01559 032133'],
            }),
          ),
        },
        { description: 'Identifies the contact associated with the order.' },
      ),
    ),
    metaInfo: Type.Optional(
      Type.Record(Type.String(), Type.Union([Type.String(), Type.Integer(), Type.Boolean()]), {
        description:
          'Meta data of order to store additional detail such as custom message, customer type, source.',
        examples: [
          {
            customer_loyalty_tier: 'Gold',
            gift_message: 'Happy Birthday!',
            order_source: 'Website',
          },
        ],
      }),
    ),
    products: Type.Array(
      Type.Object(
        {
          price: Type.Number({ description: 'The price of a unit of product', examples: [99.99] }),
          productId: Type.String({ description: 'ID of the product.', examples: ['P1'] }),
          variantId: Type.Optional(
            Type.String({ description: 'Product ID of the red color shirts.', examples: ['P100'] }),
          ),
          quantity: Type.Optional(
            Type.Integer({
              description:
                '**Required if quantityFloat is empty.**\n\nNumber of product units added to the cart (whole numbers only, e.g., 10)\n',
              examples: [10],
            }),
          ),
          quantityFloat: Type.Optional(
            Type.Number({
              description:
                '**Required if quantity is empty.**\n\nNumber of product units added to the cart(supports decimals, e.g., 20.52)\n',
              examples: [20.52],
            }),
          ),
        },
        { description: 'Details for the Products in an order.' },
      ),
    ),
    status: Type.String({ description: 'State of the order.', examples: ['completed'] }),
    storeId: Type.Optional(
      Type.String({ description: 'ID of store where the order is placed', examples: ['ST-21'] }),
    ),
    updatedAt: Type.String({
      description:
        'Event updated UTC date-time (YYYY-MM-DDTHH:mm:ssZ), when the status of the order is actually changed/updated.',
      examples: ['2021-07-30T10:59:23.383Z'],
    }),
  },
  { ref: 'order' },
)

export type Order = Static<typeof OrderSchema>

export const CartSchema = Type.Object(
  {
    currency: Type.Literal('EUR', {
      description: 'Currency code for the payment amount.\n',
      examples: ['EUR'],
    }),
    specificAmount: Type.Integer({
      description:
        'Payment amount, in cents. e.g. if you want to request €12.00, then the amount in cents is 1200.\n',
      examples: [1200],
    }),
  },
  { ref: 'cart', description: 'Specify the payment currency and amount.\n' },
)

export type Cart = Static<typeof CartSchema>

export const ConfigurationSchema = Type.Object(
  {
    customSuccessUrl: Type.String({
      description: 'Absolute URL of the custom success page.\n',
      examples: ['https://my-company.com/payment-success'],
    }),
  },
  {
    ref: 'configuration',
    description:
      'Optional. Redirect contact to a custom success page once payment is successful. If empty the default Brevo page will be displayed once a payment is validated\n',
  },
)

export type Configuration = Static<typeof ConfigurationSchema>

export const NotificationSchema = Type.Object(
  {
    channel: Type.Literal('email', {
      description: 'Channel used to send the notifications.\n',
      examples: ['email'],
    }),
    text: Type.String({
      description:
        'Use this field if you want to give more context to your contact about the payment request.\n',
      examples: ['Please pay for your yoga class.'],
    }),
  },
  {
    ref: 'notification',
    description:
      'Optional. Use this object if you want to let Brevo send an email to the contact, with the payment request URL. If empty, no notifications (message and reminders) will be sent.\n',
  },
)

export type Notification = Static<typeof NotificationSchema>

export const GetProductDetailsSchema = Type.Object(
  {
    brand: Type.Optional(
      Type.String({ maxLength: 128, description: 'Brand of the product', examples: ['Adidas'] }),
    ),
    categories: Type.Optional(
      Type.Array(Type.String(), { description: 'Category ID-s of the product' }),
    ),
    createdAt: Type.String({
      description: 'Creation UTC date-time of the product (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      examples: ['2017-05-12T12:30:00Z'],
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 3000,
        description: 'Description of the product',
        examples: ['Shoes for sports'],
      }),
    ),
    id: Type.String({
      description: 'Product ID for which you requested the details',
      examples: ['P11'],
    }),
    imageUrl: Type.Optional(
      Type.String({
        description: 'Absolute URL to the cover image of the product',
        examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'],
      }),
    ),
    isDeleted: Type.Optional(
      Type.Boolean({
        description: "Product deleted from the shop's database but not from Brevo",
        examples: [true],
      }),
    ),
    metaInfo: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Meta data of product such as description, vendor, producer, stock level, etc.',
          examples: [{ brand: 'addidas', description: 'Shoes for sports' }],
        },
      ),
    ),
    modifiedAt: Type.String({
      description: 'Last modification UTC date-time of the product (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      examples: ['2017-05-12T12:30:00Z'],
    }),
    name: Type.String({
      description: 'Name of the product for which you requested the details',
      examples: ['Iphone 11'],
    }),
    parentId: Type.Optional(Type.String({ description: 'Parent product id of the product' })),
    price: Type.Optional(Type.Number({ description: 'Price of the product' })),
    alternativePrice: Type.Optional(
      Type.Number({ description: 'Alternative price of the product' }),
    ),
    s3Original: Type.Optional(Type.String({ description: 'S3 url of original image' })),
    s3ThumbAnalytics: Type.String({
      description: 'S3 thumbnail url of original image in 120x120 dimension for analytics section',
    }),
    s3ThumbEditor: Type.String({
      description: 'S3 thumbnail url of original image in 600x400 dimension for editor section',
    }),
    sku: Type.Optional(Type.String({ description: 'Product identifier from the shop' })),
    stock: Type.Optional(
      Type.Number({
        description: "Current stock value of the product from the shop's database",
        examples: [100],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'URL to the product',
        examples: ['http://mydomain.com/product/electronics/product1'],
      }),
    ),
  },
  { ref: 'getProductDetails' },
)

export type GetProductDetails = Static<typeof GetProductDetailsSchema>

export const GetEventsListSchema = Type.Object(
  {
    events: Type.Optional(
      Type.Array(
        Type.Object({
          contact_id: Type.Optional(
            Type.Integer({ description: 'Contact ID associated with the event' }),
          ),
          event_date: Type.Optional(
            Type.String({ format: 'date-time', description: 'Date and time of the event' }),
          ),
          event_name: Type.Optional(Type.String({ description: 'Name of the event' })),
          event_filter_id: Type.Optional(Type.String({ description: 'Filter ID of the event' })),
          object_type: Type.Optional(
            Type.String({ description: 'Object type associated with the event' }),
          ),
          event_properties: Type.Optional(
            Type.Any({ description: 'Event-level custom properties' }),
          ),
          contact_properties: Type.Optional(
            Type.Any({ description: 'Contact-level properties at time of event' }),
          ),
        }),
        { description: 'List of matching events ordered by event_date descending' },
      ),
    ),
    count: Type.Integer({
      description: 'Total count of events matching the filters (use for pagination)',
    }),
  },
  {
    ref: 'getEventsList',
    description: 'Response containing a list of events and the total count for pagination',
  },
)

export type GetEventsList = Static<typeof GetEventsListSchema>

export const BatchAcceptedResponseSchema = Type.Object(
  {
    message: Type.String({
      description: 'Confirmation message indicating the batch was accepted',
      examples: ['Batch accepted. Valid events have been added to the processing queue.'],
    }),
    count: Type.Integer({ description: 'Number of events queued for processing', examples: [7] }),
  },
  {
    ref: 'batchAcceptedResponse',
    description: 'Response returned when all events in the batch are accepted for async processing',
  },
)

export type BatchAcceptedResponse = Static<typeof BatchAcceptedResponseSchema>

export const BatchEventsResponseSchema = Type.Object(
  {
    status: Type.String({ description: 'Status of the batch request' }),
    total_events: Type.Integer({ description: 'Total number of events submitted in the batch' }),
    successful_events: Type.Integer({
      description: 'Number of events that were successfully processed',
    }),
    failed_events: Type.Integer({ description: 'Number of events that failed to be processed' }),
    errors: Type.Array(
      Type.Object({
        eventIndex: Type.Optional(
          Type.Array(Type.Integer(), {
            description: 'Index positions (0-based) of the events that caused the error',
          }),
        ),
        message: Type.Optional(Type.String({ description: 'Description of the error' })),
      }),
      { description: 'List of errors for the failed events' },
    ),
  },
  {
    ref: 'batchEventsResponse',
    description: 'Response returned when a batch of events is processed',
  },
)

export type BatchEventsResponse = Static<typeof BatchEventsResponseSchema>

export const BalanceDefinitionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Unique identifier for the balance definition.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the balance definition.' })),
    description: Type.Optional(
      Type.String({ description: 'Short description of the balance definition.' }),
    ),
    imageRef: Type.Optional(
      Type.String({ format: 'uri', description: 'Optional image reference URL.' }),
    ),
    meta: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'Additional metadata for the balance definition.',
      }),
    ),
    unit: Type.Optional(
      Type.Union(
        [
          Type.Literal('POINTS'),
          Type.Literal('EUR'),
          Type.Literal('USD'),
          Type.Literal('MXN'),
          Type.Literal('GBP'),
          Type.Literal('INR'),
          Type.Literal('CAD'),
          Type.Literal('SGD'),
          Type.Literal('RON'),
          Type.Literal('JPY'),
          Type.Literal('MYR'),
          Type.Literal('CLP'),
          Type.Literal('PEN'),
          Type.Literal('MAD'),
          Type.Literal('AUD'),
          Type.Literal('CHF'),
          Type.Literal('BRL'),
        ],
        { description: 'Unit of balance measurement.' },
      ),
    ),
    minAmount: Type.Optional(Type.Number({ description: 'Minimum allowable balance.' })),
    maxAmount: Type.Optional(Type.Number({ description: 'Maximum allowable balance.' })),
    maxCreditAmountLimit: Type.Optional(
      Type.Number({ description: 'Maximum credit allowed per operation.' }),
    ),
    maxDebitAmountLimit: Type.Optional(
      Type.Number({ description: 'Maximum debit allowed per operation.' }),
    ),
    balanceOptionAmountOvertakingStrategy: Type.Optional(
      Type.Union([Type.Literal('strict'), Type.Literal('partial')], {
        description:
          'Partial enables partial credit of balance if maximum balance limit is reached. Strict enables rejection of a transaction if it will breach the max balance limit.',
      }),
    ),
    balanceOptionCreditRounding: Type.Optional(
      Type.Union([Type.Literal('lower'), Type.Literal('upper'), Type.Literal('natural')], {
        description: 'Rounding strategy for credit transactions.',
      }),
    ),
    balanceOptionDebitRounding: Type.Optional(
      Type.Union([Type.Literal('lower'), Type.Literal('upper'), Type.Literal('natural')], {
        description: 'Rounding strategy for debit transactions.',
      }),
    ),
    balanceAvailabilityDurationValue: Type.Optional(
      Type.Integer({ description: 'Number of time units before the balance expires.' }),
    ),
    balanceAvailabilityDurationUnit: Type.Optional(
      Type.Union(
        [Type.Literal('day'), Type.Literal('week'), Type.Literal('month'), Type.Literal('year')],
        { description: 'Unit of time for the balance availability duration.' },
      ),
    ),
    balanceAvailabilityDurationModifier: Type.Optional(
      Type.Union(
        [
          Type.Literal('noModification'),
          Type.Literal('startOfPeriod'),
          Type.Literal('endOfPeriod'),
        ],
        {
          description:
            'Modifier for balance availability duration. startOfPeriod causes expiry at the start of the period, endOfPeriod at the end. noModification uses the exact duration from the credit date.',
        },
      ),
    ),
    balanceExpirationDate: Type.Optional(
      Type.String({
        description:
          'Fixed expiration date in dd/mm format. The balance expires when this date next appears in the calendar. Only one of balanceExpirationDate or balance availability duration fields can be used.',
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of balance definition creation.',
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Timestamp of the last update.' }),
    ),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of balance definition deletion (nullable).',
      }),
    ),
  },
  { ref: 'balanceDefinition' },
)

export type BalanceDefinition = Static<typeof BalanceDefinitionSchema>

export const BalanceLimitSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Unique identifier for the balance limit.' }),
    ),
    balanceDefinitionId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Balance definition ID.' }),
    ),
    transactionType: Type.Optional(
      Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
        description: 'Specifies whether the limit applies to credit or debit transactions.',
      }),
    ),
    constraintType: Type.Optional(
      Type.Union([Type.Literal('transaction'), Type.Literal('amount')], {
        description: 'Defines the type of constraint (transaction count or amount).',
      }),
    ),
    durationValue: Type.Optional(
      Type.Integer({ description: 'Number of time units the balance limit applies to.' }),
    ),
    durationUnit: Type.Optional(
      Type.Union(
        [
          Type.Literal('hour'),
          Type.Literal('day'),
          Type.Literal('week'),
          Type.Literal('month'),
          Type.Literal('year'),
        ],
        { description: 'Time unit for the balance limit.' },
      ),
    ),
    value: Type.Optional(
      Type.Number({ description: 'The maximum allowed value for the defined constraint.' }),
    ),
    slidingSchedule: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the limit resets periodically based on a sliding schedule.',
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of when the balance limit was created.',
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp of the last update to the balance limit.',
      }),
    ),
  },
  { ref: 'balanceLimit' },
)

export type BalanceLimit = Static<typeof BalanceLimitSchema>

export const TransactionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Unique identifier (UUID) of the transaction.' }),
    ),
    amount: Type.Optional(Type.Number({ description: 'The transaction amount.' })),
    balance: Type.Optional(
      Type.Number({
        description:
          "The contact's total balance for this balance definition after the transaction was applied. Only returned when the transaction actually updated the balance (i.e. it was completed or auto-completed).",
      }),
    ),
    transactionType: Type.Optional(
      Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
        description: 'The type of the transaction.',
      }),
    ),
    meta: Type.Optional(
      Type.Any({ description: 'Optional metadata associated with the transaction.' }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('draft'),
          Type.Literal('completed'),
          Type.Literal('rejected'),
          Type.Literal('cancelled'),
          Type.Literal('expired'),
        ],
        { description: 'The current status of the transaction.' },
      ),
    ),
    loyaltyProgramId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier (UUID) of the associated loyalty program.',
      }),
    ),
    balanceDefinitionId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier (UUID) of the associated balance definition.',
      }),
    ),
    contactId: Type.Optional(
      Type.Integer({
        description: 'Unique identifier of the contact associated with the transaction.',
      }),
    ),
    eventTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Optional timestamp indicating when the transaction event occurred (ISO 8601 format).',
      }),
    ),
    rejectReason: Type.Optional(
      Type.String({
        description: 'Reason for rejection if the transaction was declined (nullable).',
      }),
    ),
    rejectedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the transaction was rejected (nullable).',
      }),
    ),
    expirationDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Expiry date of the transaction (nullable).',
      }),
    ),
    completedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the transaction was completed (nullable).',
      }),
    ),
    cancelledAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the transaction was canceled (nullable).',
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the transaction was created.',
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the transaction was last updated.',
      }),
    ),
  },
  {
    ref: 'transaction',
    description: 'Represents a transaction involving a balance, including status and timestamps.',
  },
)

export type Transaction = Static<typeof TransactionSchema>

export const LoyaltyProgramSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Loyalty Program unique identifier.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Loyalty Program name.' })),
    description: Type.Optional(Type.String({ description: 'Loyalty Program description.' })),
    meta: Type.Optional(
      Type.Record(Type.String(), Type.Any(), { description: 'Loyalty Program metadata.' }),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('inactive'), Type.Literal('active'), Type.Literal('draft')], {
        description: 'Current state of the loyalty program.',
      }),
    ),
    subscriptionPoolId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Loyalty Program subscription pool ID.' }),
    ),
    subscriptionGeneratorId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Loyalty Program subscription generator ID.' }),
    ),
    pattern: Type.Optional(Type.String({ description: 'Subscription code pattern.' })),
    codeCount: Type.Optional(
      Type.Integer({ description: 'Number of available subscription codes.' }),
    ),
    documentId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Associated document identifier.' }),
    ),
    birthdayAttribute: Type.Optional(
      Type.String({ description: 'Contact attribute name used for birthday tracking.' }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the loyalty program was created.',
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the loyalty program was last modified.',
      }),
    ),
  },
  { ref: 'loyaltyProgram' },
)

export type LoyaltyProgram = Static<typeof LoyaltyProgramSchema>

export const RedeemSchema = Type.Object(
  {
    cancelledAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the redemption was cancelled',
      }),
    ),
    completedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the redemption was completed',
      }),
    ),
    contactId: Type.Optional(Type.Integer({ description: 'Unique identifier for the contact' })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the redemption was created',
      }),
    ),
    debitTransactionId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Unique identifier for the debit transaction' }),
    ),
    expiresAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Timestamp when the redemption expires' }),
    ),
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Unique identifier for the redemption' }),
    ),
    loyaltyProgramId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Unique identifier for the loyalty program' }),
    ),
    meta: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'Additional metadata associated with the redemption',
      }),
    ),
    rejectReason: Type.Optional(
      Type.String({ description: 'Reason for rejection if the redemption was rejected' }),
    ),
    rejectedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the redemption was rejected',
      }),
    ),
    rewardAttributionId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Unique identifier for the reward attribution' }),
    ),
    status: Type.Optional(Type.String({ description: 'Current status of the redemption' })),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the redemption was last updated',
      }),
    ),
  },
  { ref: 'redeem' },
)

export type Redeem = Static<typeof RedeemSchema>

export const NodeResponseSchema = Type.Cyclic(
  {
    NodeResponseSchema: Type.Object({
      args: Type.Optional(
        Type.Array(Type.Ref('NodeResponseSchema'), { description: 'array[object]' }),
      ),
      array: Type.Optional(
        Type.Array(Type.Ref('NodeResponseSchema'), {
          description: 'Array values for rule definition',
        }),
      ),
      boolean: Type.Optional(Type.Boolean({ description: 'Boolean values for rule definition' })),
      description: Type.Optional(Type.String({ description: 'Description for rule definition' })),
      float: Type.Optional(Type.Number({ description: 'Float values for rule definition' })),
      int: Type.Optional(Type.Integer({ description: 'int64' })),
      op: Type.Optional(Type.String({ description: 'Operator selected for rule definition' })),
      string: Type.Optional(Type.String({ description: 'Boolean values for rule definition' })),
    }),
  },
  'NodeResponseSchema',
  { ref: 'nodeResponse' },
)

export type NodeResponse = Static<typeof NodeResponseSchema>

export const ValueResponseSchema = Type.Cyclic(
  {
    ValueResponseSchema: Type.Object({
      array: Type.Optional(
        Type.Array(Type.Ref('ValueResponseSchema'), {
          description: 'Array values to define the rule',
        }),
      ),
      boolean: Type.Optional(Type.Boolean({ description: 'Boolean values for rule definition' })),
      contactProperty: Type.Optional(Type.String({ description: 'string' })),
      date: Type.Optional(Type.String({ description: 'Selected date for rule definition' })),
      eventProperty: Type.Optional(
        Type.String({ description: 'Selected event property for rule definition' }),
      ),
      expression: Type.Optional(NodeResponseSchema),
      number: Type.Optional(Type.Number({ description: 'Boolean values for rule definition' })),
      string: Type.Optional(Type.String({ description: 'String values for rule definition' })),
    }),
  },
  'ValueResponseSchema',
  { ref: 'valueResponse' },
)

export type ValueResponse = Static<typeof ValueResponseSchema>

export const RuleConditionResponseSchema = Type.Cyclic(
  {
    RuleConditionResponseSchema: Type.Object({
      and: Type.Optional(
        Type.Array(Type.Ref('RuleConditionResponseSchema'), {
          description: 'Metric to indicate AND between rules',
        }),
      ),
      lhs: Type.Optional(ValueResponseSchema),
      op: Type.Optional(Type.String({ description: 'Selected operator for the rule' })),
      or: Type.Optional(
        Type.Array(Type.Ref('RuleConditionResponseSchema'), {
          description: 'Metric to indicate OR between rules',
        }),
      ),
      rhs: Type.Optional(ValueResponseSchema),
    }),
  },
  'RuleConditionResponseSchema',
  { ref: 'ruleConditionResponse' },
)

export type RuleConditionResponse = Static<typeof RuleConditionResponseSchema>

export const TierGroupSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the tier group was created',
      }),
    ),
    downgradeStrategy: Type.Optional(
      Type.Union(
        [
          Type.Literal('real_time'),
          Type.Literal('membership_anniversary'),
          Type.Literal('tier_anniversary'),
        ],
        {
          description:
            'Select real_time to downgrade tier on real time balance updates. Select membership_anniversary to downgrade tier on subscription anniversary. Select tier_anniversary to downgrade tier on tier anniversary.',
          default: 'real_time',
        },
      ),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Tier group unique identifier' })),
    loyaltyProgramId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Associated loyalty program Id' }),
    ),
    name: Type.Optional(Type.String({ description: 'Tier group name' })),
    tierOrder: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description: 'Order of the tiers in the group in ascending order',
        examples: [[]],
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the tier group was last updated',
      }),
    ),
    upgradeStrategy: Type.Optional(
      Type.Union(
        [
          Type.Literal('real_time'),
          Type.Literal('membership_anniversary'),
          Type.Literal('tier_anniversary'),
        ],
        {
          description:
            'Select real_time to upgrade tier on real time balance updates. Select membership_anniversary to upgrade tier on subscription anniversary. Select tier_anniversary to upgrade tier on tier anniversary.',
          default: 'real_time',
        },
      ),
    ),
    upgradeSchedule: Type.Optional(
      Type.Object(
        {
          strategy: Type.Optional(Type.String({ description: 'Schedule strategy type.' })),
          durationValue: Type.Optional(
            Type.Integer({ description: 'Duration value for the schedule.' }),
          ),
          durationUnit: Type.Optional(
            Type.Union(
              [
                Type.Literal('day'),
                Type.Literal('week'),
                Type.Literal('month'),
                Type.Literal('year'),
              ],
              { description: 'Duration unit for the schedule.' },
            ),
          ),
          durationModifier: Type.Optional(
            Type.Union([Type.Literal('start_of_period'), Type.Literal('end_of_period')], {
              description: 'Modifier for the duration.',
            }),
          ),
          scheduledDate: Type.Optional(
            Type.String({ description: 'Scheduled date in DD/MM format.' }),
          ),
        },
        { description: 'Schedule configuration for tier upgrades.' },
      ),
    ),
    downgradeSchedule: Type.Optional(
      Type.Object(
        {
          strategy: Type.Optional(Type.String({ description: 'Schedule strategy type.' })),
          durationValue: Type.Optional(
            Type.Integer({ description: 'Duration value for the schedule.' }),
          ),
          durationUnit: Type.Optional(
            Type.Union(
              [
                Type.Literal('day'),
                Type.Literal('week'),
                Type.Literal('month'),
                Type.Literal('year'),
              ],
              { description: 'Duration unit for the schedule.' },
            ),
          ),
          durationModifier: Type.Optional(
            Type.Union([Type.Literal('start_of_period'), Type.Literal('end_of_period')], {
              description: 'Modifier for the duration.',
            }),
          ),
          scheduledDate: Type.Optional(
            Type.String({ description: 'Scheduled date in DD/MM format.' }),
          ),
        },
        { description: 'Schedule configuration for tier downgrades.' },
      ),
    ),
  },
  { ref: 'tierGroup' },
)

export type TierGroup = Static<typeof TierGroupSchema>

export const TierSchema = Type.Object(
  {
    accessConditions: Type.Optional(
      Type.Array(
        Type.Object({
          balanceDefinitionId: Type.Optional(
            Type.String({ format: 'uuid', description: 'Balance definition identifier' }),
          ),
          createdAt: Type.Optional(Type.String({ format: 'date-time' })),
          minimumValue: Type.Optional(
            Type.Integer({ description: 'Minimum value required to access this tier' }),
          ),
          updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
        }),
        { description: 'Conditions required to access this tier' },
      ),
    ),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    groupId: Type.Optional(Type.String({ format: 'uuid', description: 'Associated group Id' })),
    imageRef: Type.Optional(Type.String({ description: 'Tier image reference' })),
    loyaltyProgramId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Associated loyalty program Id' }),
    ),
    name: Type.Optional(Type.String({ description: 'Tier name' })),
    tierId: Type.Optional(Type.String({ format: 'uuid', description: 'Tier id' })),
    tierRewards: Type.Optional(
      Type.Array(
        Type.Object({
          createdAt: Type.Optional(Type.String({ format: 'date-time' })),
          rewardId: Type.Optional(
            Type.String({
              format: 'uuid',
              description: 'Reward to be attributed on tier assignment',
            }),
          ),
          updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
        }),
        { description: 'Rewards associated with this tier' },
      ),
    ),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'tier' },
)

export type Tier = Static<typeof TierSchema>

export const WalletPassInstallUrlSchema = Type.Object(
  {
    url: Type.String({
      format: 'uri',
      description:
        'The wallet installation URL for the contact. Opening it lets the contact add the pass to their Apple Wallet or Google Wallet.',
      examples: ['https://wallet.brevo.com/pass/eyJhbGciOiJ...'],
    }),
  },
  { ref: 'walletPassInstallUrl' },
)

export type WalletPassInstallUrl = Static<typeof WalletPassInstallUrlSchema>

export const WalletPassRedeemRequestSchema = Type.Object(
  {
    amountSpent: Type.Optional(
      Type.Number({
        description:
          'Amount spent during the visit or transaction. Useful for point-of-sale integrations and purchase tracking.',
        examples: [45.99],
      }),
    ),
    customData: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          "Arbitrary key/value pairs merged into the scan event's properties, for use in automations and segmentation (e.g. register id, cashier, department). Reserved keys take precedence over the same keys supplied here: `passId` is always set by the endpoint, and `location`, `amountSpent` and `eventTag` are replaced by the matching top-level fields when those are sent.",
        examples: [{ register_id: 'POS-12', cashier: 'Alice' }],
      }),
    ),
    eventTag: Type.Optional(
      Type.String({
        description:
          'Free-form tag identifying the event or context of the scan (e.g. an event name a contact attended). Useful to segment or route automations.',
        examples: ['Summer2026'],
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Location where the scan occurred. Can be a store name, address, or any identifier relevant to your use case.',
        examples: ['Mall of America, Minneapolis'],
      }),
    ),
  },
  { ref: 'walletPassRedeemRequest' },
)

export type WalletPassRedeemRequest = Static<typeof WalletPassRedeemRequestSchema>

export const WalletPassRedeemResponseSchema = Type.Object(
  {
    message: Type.String({
      description: 'Human-readable confirmation message.',
      examples: ['Installation redeemed successfully'],
    }),
    success: Type.Boolean({
      description: 'Indicates whether the scan/redemption was recorded.',
      examples: [true],
    }),
  },
  { ref: 'walletPassRedeemResponse' },
)

export type WalletPassRedeemResponse = Static<typeof WalletPassRedeemResponseSchema>

export const AutomationWorkflowDefinitionSchema = Type.Object(
  {
    id: Type.Integer({ description: 'ID of the automation' }),
    name: Type.String({ description: 'Name of the automation' }),
    description: Type.Optional(
      Type.String({ description: 'Internal description of the automation, when it has one' }),
    ),
    version: Type.String({
      description:
        'Identifies the current content of the automation; `PUT /automation/workflows/{workflowId}` needs it',
    }),
    status: Type.Union([Type.Literal('active'), Type.Literal('pause'), Type.Literal('inactive')], {
      description: 'active, pause, or inactive (a draft or a stopped automation)',
    }),
    editor: Type.Optional(Type.String({ description: 'Editor the automation was built with' })),
    editor_url: Type.Optional(
      Type.String({
        description:
          'Link that opens the automation in the Brevo automation editor; left out when not available',
      }),
    ),
    triggers: Type.Array(
      Type.Object({
        id: Type.Optional(
          Type.Integer({
            description:
              "Trigger id. Send it back as the trigger's `id` in `PUT /automation/workflows/{workflowId}` to keep the trigger.",
          }),
        ),
        type: Type.Optional(
          Type.String({
            description: 'Trigger type; `custom_event` for a custom event, whatever editor made it',
          }),
        ),
        source: Type.Optional(
          Type.String({ description: 'Where the event comes from, for example custom' }),
        ),
        reentry: Type.Optional(
          Type.Object(
            {
              allowed: Type.Optional(
                Type.Boolean({
                  description: 'False: each contact runs the workflow at most once, ever',
                }),
              ),
              delay: Type.Optional(
                Type.String({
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
        event_name: Type.Optional(
          Type.String({ description: "custom_event only. The custom event's name." }),
        ),
        lists: Type.Optional(
          Type.Array(Type.Any(), {
            description: 'Lists that start the automation, each `{"id", "name"}`',
          }),
        ),
        segment: Type.Optional(Type.Any({ description: 'The segment `{"id", "name"}`' })),
        schedule: Type.Optional(
          Type.Any({
            description:
              'When the trigger runs, as written to `POST /automation/workflows` (day_of_week is ISO, 1=Monday ... 7=Sunday)',
          }),
        ),
        attribute: Type.Optional(
          Type.String({ description: 'anniversary only. The date attribute.' }),
        ),
        when: Type.Optional(
          Type.String({
            description: 'anniversary only. same_day, before_the_date or after_the_date.',
          }),
        ),
        offset: Type.Optional(
          Type.Any({ description: 'anniversary only. `{"duration", "unit"}`.' }),
        ),
        incomplete: Type.Optional(
          Type.Boolean({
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
    steps: Type.Array(
      Type.Object({
        id: Type.Integer({ description: 'Step id assigned by Brevo' }),
        type: Type.String({
          description:
            'Step type. Besides the types `POST /automation/workflows` accepts, the read view returns the types set in the Brevo editor: wait_until_event, conditional_split, smart_split, send_whatsapp, send_push, notify_by_email, send_one_to_one_email, assign_user, update_company_attribute, create_task, create_deal, duplicate_deal, update_deal_attribute, and `other` for any other type. More types may be added.',
        }),
        next: Type.Union([
          Type.Integer({
            description:
              'Id of the step that runs after this one; null at the end of a path, and for a step that branches',
          }),
          Type.Null(),
        ]),
      }),
      {
        description:
          'Steps in path order, each with `id`, `type` and `next` (the following step id, or null). A delay reads back as `wait` `{"mode", "duration"}`; an email, SMS, WhatsApp or push message as `message` `{"channel", "template_id"}`, and an email `message` also has `template_name` and `subject`, the name and subject of the template the step sends (its copy; left out when the template is missing), and `source_template_id` when known. Conditions and splits carry their branches, and their own `next` is null. A `percentage_split` reads back both as `split.variants` and as a `percentage_split` object, in the shape create and update take. The settings of a step are in the object named after its type, with the same names as in `POST /automation/workflows`, when they are stored: `add_to_list` and `remove_from_list` `{"lists"}`, `update_contact_attribute` `{"attribute", "action", "type", "value", "index", "date_mode", "operation"}`, `call_webhook` `{"url", "include_contact_attributes", "include_event_data"}`, `send_sms` `{"sender", "content" or "template_id", "sms_type", "send_window", "event_data", ...}`, `send_email` `{"tags", "frequency_cap", "send_window", "cc", "bcc", "event_data"}` next to its `message`, `blocklist_contact` `{"scope", "senders"}`, `delete_contact` `{}`, `start_another_workflow` `{"workflow_id", "step_id", "workflow_name", "step_name"}` and `go_to_step` `{"step"}`. Webhook auth and headers are never returned, and a webhook `url` reads back as its origin only (`https://host`): its path and query can hold a secret. A setting that is not stored is left out.\n',
      },
    ),
  },
  {
    ref: 'automationWorkflowDefinition',
    description: 'An automation workflow as `GET /automation/workflows/{workflowId}` returns it',
  },
)

export type AutomationWorkflowDefinition = Static<typeof AutomationWorkflowDefinitionSchema>

export const AutomationWorkflowEditableSchema = Type.Object(
  {
    version: Type.String({ description: "The workflow's current version, also inside `request`" }),
    request: Type.Any({
      description:
        "The body of `PUT /automation/workflows/{workflowId}`, with `version`, ready to edit. It keeps each send_email step's source `template_id`, so sending it back unchanged keeps the step's copy of the template.",
    }),
    templates: Type.Record(
      Type.String(),
      Type.Object({
        template_id: Type.Optional(
          Type.Integer({ description: 'The template the step sends (its copy)' }),
        ),
        name: Type.Optional(Type.String({ description: 'Left out when the template is missing' })),
        subject: Type.Optional(
          Type.String({ description: 'Left out when the template is missing' }),
        ),
        source_template_id: Type.Optional(
          Type.Integer({ description: 'The template it was copied from, when known' }),
        ),
      }),
      { description: 'For each send_email step, keyed by its id in `request`: the email it sends' },
    ),
    unsupported: Type.Array(
      Type.Object({
        kind: Type.Optional(Type.String({ description: 'trigger, step, condition or workflow' })),
        id: Type.Optional(Type.Integer()),
        type: Type.Optional(Type.String()),
        reason: Type.Optional(Type.String()),
      }),
      {
        description:
          'Parts of the workflow the API cannot express. When not empty, the workflow can only be edited in the Brevo automation editor.',
      },
    ),
    preserved: Type.Object(
      {
        conditions: Type.Optional(
          Type.Array(
            Type.Object({
              kind: Type.Optional(Type.Union([Type.Literal('exit'), Type.Literal('reset')])),
              id: Type.Optional(Type.Integer()),
              type: Type.Optional(
                Type.String({ description: "The condition's stored event name" }),
              ),
            }),
            { description: 'Exit and reset conditions of the workflow' },
          ),
        ),
        settings: Type.Optional(
          Type.Array(
            Type.Object({
              path: Type.Optional(
                Type.String({
                  description: 'Path of the trigger or step in `request`, for example steps[2]',
                }),
              ),
              id: Type.Optional(Type.Integer()),
              fields: Type.Optional(Type.Array(Type.String())),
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
  {
    ref: 'automationWorkflowEditable',
    description: 'An automation workflow as an editable body, returned with `format=request`',
  },
)

export type AutomationWorkflowEditable = Static<typeof AutomationWorkflowEditableSchema>

export const AutomationChannelMetricsSchema = Type.Object(
  {
    sent: Type.Optional(Type.Integer({ examples: [1480] })),
    delivered: Type.Optional(Type.Integer({ examples: [1461] })),
    deliverability_rate: Type.Optional(
      Type.Union([Type.Number({ examples: [0.9872] }), Type.Null()]),
    ),
    opens: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    unique_opens: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    open_rate: Type.Optional(Type.Union([Type.Number({ examples: [0.4127] }), Type.Null()])),
    clicks: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    unique_clicks: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    click_through_rate: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    click_to_open_rate: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    soft_bounces: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    hard_bounces: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    unsubscribes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    unsubscribe_rate: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    spam_complaints: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    spam_complaint_rate: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    untrackable_contacts: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Contacts whose opens cannot be tracked (email only)' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'automationChannelMetrics',
    description:
      'Message metrics of a channel or step. A metric the channel does not report is `null`: SMS reports clicks and unsubscribes, WhatsApp unsubscribes, push clicks and unique clicks, and email all of them. Rates are fractions between 0 and 1, `null` when their denominator is 0; open, click-through, unsubscribe and spam complaint rates are over delivered messages, click-to-open over unique opens.',
  },
)

export type AutomationChannelMetrics = Static<typeof AutomationChannelMetricsSchema>

export const AutomationWorkflowMetricsSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'ID of the automation workflow', examples: [1271] }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the automation workflow', examples: ['Welcome series'] }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('pause'), Type.Literal('inactive')], {
        description: 'Current status of the workflow',
        examples: ['active'],
      }),
    ),
    date_range: Type.Optional(
      Type.Object(
        {
          period: Type.Optional(
            Type.String({
              description:
                'The `date_range` preset used, `custom` for `from_date` and `to_date`, or `all_time` when neither was given',
              examples: ['last_30_days'],
            }),
          ),
          from: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Start of the range, UTC (`YYYY-MM-DDThh:mm:ssZ`). For `all_time`, 15 minutes before the workflow was created.',
            }),
          ),
          to: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'End of the range, UTC. For a preset or `all_time`, when the request was served; for a `to_date` given as a date, 23:59:59 that day.',
            }),
          ),
        },
        { description: 'The date range the metrics cover' },
      ),
    ),
    throughput: Type.Optional(
      Type.Object(
        {
          started: Type.Optional(
            Type.Integer({ description: 'Contacts that started the workflow', examples: [1520] }),
          ),
          finished: Type.Optional(
            Type.Integer({
              description: 'Contacts that reached the end of the workflow',
              examples: [1302],
            }),
          ),
          suspended: Type.Optional(
            Type.Integer({
              description: 'Contacts that left the workflow before its end',
              examples: [12],
            }),
          ),
          active_now: Type.Optional(
            Type.Object(
              {
                count: Type.Optional(Type.Integer({ examples: [206] })),
                as_of: Type.Optional(Type.String({ description: 'When the count was taken' })),
              },
              { description: 'Contacts in the workflow when the request was served' },
            ),
          ),
          entry_breakdown: Type.Optional(
            Type.Object(
              {
                through_displayed_triggers: Type.Optional(Type.Integer()),
                through_deleted_triggers: Type.Optional(Type.Integer()),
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
    conversions: Type.Optional(
      Type.Union([
        Type.Object(
          {
            currency: Type.Optional(
              Type.String({ description: 'Currency of `revenue`', examples: ['EUR'] }),
            ),
            events: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.Optional(Type.Integer({ description: 'ID of the conversion event' })),
                  name: Type.Optional(
                    Type.String({
                      description: 'Name of the conversion event',
                      examples: ['Order completed'],
                    }),
                  ),
                  count: Type.Optional(Type.Integer({ description: 'Number of conversions' })),
                  revenue: Type.Optional(
                    Type.Number({ description: 'Revenue of the conversions' }),
                  ),
                }),
              ),
            ),
          },
          {
            description:
              "Conversion events attributed to the workflow's message steps, each summed over the steps. `null` when the workflow has no conversion data, or conversion tracking is not enabled for the account.",
          },
        ),
        Type.Null(),
      ]),
    ),
    channels: Type.Optional(
      Type.Record(Type.String(), AutomationChannelMetricsSchema, {
        description:
          'Message metrics summed per channel, keyed by channel (`email`, `sms`, `whatsapp`, `push`). Only the channels the workflow sends through are present.',
      }),
    ),
    steps: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.Integer({ description: 'ID of the step' })),
          type: Type.Optional(
            Type.String({ description: 'Type of the step', examples: ['send_email'] }),
          ),
          channel: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Channel of a message step (`email`, `sms`, `whatsapp` or `push`), `null` otherwise',
              }),
              Type.Null(),
            ]),
          ),
          contacts: Type.Optional(
            Type.Integer({
              description: 'Contacts that went through the step over the date range',
            }),
          ),
          metrics: Type.Optional(Type.Union([AutomationChannelMetricsSchema, Type.Null()])),
        }),
        { description: 'Only with `include=steps`. Every step of the workflow, in order.' },
      ),
    ),
  },
  { ref: 'automationWorkflowMetrics' },
)

export type AutomationWorkflowMetrics = Static<typeof AutomationWorkflowMetricsSchema>

export const GetExtendedCampaignOverviewSchema = Type.Intersect(
  [
    Type.Object({
      attachmentFile: Type.Optional(
        Type.String({
          description:
            'Url of the attachment file. Only available if the campaign has an attachment.',
          examples: ['http://mydomain.com/campaign/attachment/file.pdf'],
        }),
      ),
      abTesting: Type.Optional(
        Type.Boolean({
          description:
            'Status of A/B Test for the campaign. abTesting = false means it is disabled, & abTesting = true means it is enabled.',
          examples: [true],
        }),
      ),
      id: Type.Integer({ description: 'ID of the campaign', examples: [12] }),
      name: Type.String({
        description: 'Name of the campaign',
        examples: ['EN - Sales Summer 2017'],
      }),
      previewText: Type.Optional(
        Type.String({
          description: 'Preview text or preheader of the email campaign',
          examples: ['Thanks for your order!'],
        }),
      ),
      scheduledAt: Type.Optional(
        Type.String({
          description: 'UTC date-time on which campaign is scheduled (YYYY-MM-DDTHH:mm:ss.SSSZ)',
          examples: ['2017-06-01T12:30:00Z'],
        }),
      ),
      sendAtBestTime: Type.Optional(
        Type.Boolean({
          description:
            'It is true if you have chosen to send your campaign at best time, otherwise it is false',
          examples: [true],
        }),
      ),
      splitRule: Type.Optional(
        Type.Integer({
          description:
            'The size of your ab-test groups. Only available if `abTesting` flag of the campaign is `true`',
          examples: [25],
        }),
      ),
      status: Type.Union(
        [
          Type.Literal('draft'),
          Type.Literal('sent'),
          Type.Literal('archive'),
          Type.Literal('queued'),
          Type.Literal('suspended'),
          Type.Literal('in_process'),
          Type.Literal('in_review'),
          Type.Literal('cancelling'),
          Type.Literal('cancelled'),
        ],
        { description: 'Status of the campaign', examples: ['sent'] },
      ),
      subject: Type.Optional(
        Type.String({
          description:
            'Subject of the campaign. Only available if `abTesting` flag of the campaign is `false`',
          examples: ['20% OFF for 2017 Summer Sales'],
        }),
      ),
      subjectA: Type.Optional(
        Type.String({
          description:
            'Subject A of the ab-test campaign. Only available if `abTesting` flag of the campaign is `true`',
          examples: ['Discover the New Collection!'],
        }),
      ),
      subjectB: Type.Optional(
        Type.String({
          description:
            'Subject B of the ab-test campaign. Only available if `abTesting` flag of the campaign is `true`',
          examples: ['Want to discover the New Collection?'],
        }),
      ),
      type: Type.Union([Type.Literal('classic'), Type.Literal('trigger')], {
        description: 'Type of campaign',
        examples: ['classic'],
      }),
      winnerCriteria: Type.Optional(
        Type.String({
          description:
            'Criteria for the winning version. Only available if `abTesting` flag of the campaign is `true`',
          examples: ['open'],
        }),
      ),
      winnerDelay: Type.Optional(
        Type.Integer({
          description:
            'The duration of the test in hours at the end of which the winning version will be sent. Only available if `abTesting` flag of the campaign is `true`',
          examples: [50],
        }),
      ),
    }),
    Type.Object({
      attachmentUrl: Type.Optional(
        Type.String({
          description:
            'URL of the attachment file associated with the campaign. Empty string if no attachment is present.',
          examples: ['https://attachment.domain.com/file.pdf'],
        }),
      ),
      createdAt: Type.String({
        description: 'Creation UTC date-time of the campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        examples: ['2017-05-01T12:30:00Z'],
      }),
      emailExpirationDate: Type.Optional(
        Type.Object(
          {
            duration: Type.Optional(
              Type.Integer({ description: 'Duration of the email expiry', examples: [30] }),
            ),
            unit: Type.Optional(
              Type.Union([Type.Literal('days'), Type.Literal('weeks'), Type.Literal('months')], {
                description: 'Unit of the duration',
                examples: ['weeks'],
              }),
            ),
          },
          {
            description:
              'Expiration date configuration for the email campaign, if set. Contains the duration and unit of the email expiry.',
          },
        ),
      ),
      footer: Type.String({
        description: 'Footer of the campaign',
        examples: ['[DEFAULT_FOOTER]'],
      }),
      header: Type.String({
        description: 'Header of the campaign',
        examples: ['[DEFAULT_HEADER]'],
      }),
      htmlContent: Type.String({
        description: 'HTML content of the campaign',
        examples: ['This is my HTML Content'],
      }),
      inlineImageActivation: Type.Optional(
        Type.Boolean({
          description:
            'Status of inline image. inlineImageActivation = false means image can’t be embedded, & inlineImageActivation = true means image can be embedded, in the email.',
          examples: [true],
        }),
      ),
      mirrorActive: Type.Optional(
        Type.Boolean({
          description:
            'Status of mirror links in campaign. mirrorActive = false means mirror links are deactivated, & mirrorActive = true means mirror links are activated, in the campaign',
          examples: [true],
        }),
      ),
      modifiedAt: Type.String({
        description:
          'UTC date-time of last modification of the campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        examples: ['2017-05-01T12:30:00Z'],
      }),
      recurring: Type.Optional(
        Type.Boolean({
          description:
            'FOR TRIGGER ONLY ! Type of trigger campaign.recurring = false means contact can receive the same Trigger campaign only once, & recurring = true means contact can receive the same Trigger campaign several times',
          examples: [true],
        }),
      ),
      replyTo: Type.String({
        format: 'email',
        description: 'Email defined as the "Reply to" of the campaign',
        examples: ['replyto@domain.com'],
      }),
      returnBounce: Type.Optional(
        Type.Integer({
          description: 'Total number of non-delivered campaigns for a particular campaign id.',
          examples: [5],
        }),
      ),
      sender: Type.Object({
        email: Type.Optional(
          Type.String({
            format: 'email',
            description: 'Sender email of the campaign',
            examples: ['marketing@mycompany.com'],
          }),
        ),
        id: Type.Optional(
          Type.Integer({ description: 'Sender id of the campaign', examples: [43] }),
        ),
        name: Type.Optional(
          Type.String({ description: 'Sender name of the campaign', examples: ['Marketing'] }),
        ),
      }),
      sentDate: Type.Optional(
        Type.String({
          description:
            "Sent UTC date-time of the campaign (YYYY-MM-DDTHH:mm:ss.SSSZ). Only available if 'status' of the campaign is 'sent'",
          examples: ['2018-12-01T16:30:00Z'],
        }),
      ),
      shareLink: Type.Optional(
        Type.String({
          description:
            'Link to share the campaign on social media. For trigger campaigns, this returns a descriptive message instead of a URL. For classic campaigns that have not been sent, this also returns a descriptive message.',
          examples: ['http://dhh.brevo.com/fhsgccc.html?t=9865448900'],
        }),
      ),
      tag: Type.Optional(
        Type.String({ description: 'Tag of the campaign', examples: ['Newsletter'] }),
      ),
      tags: Type.Optional(
        Type.Array(Type.String(), {
          description: 'List of tags of the campaign',
          examples: [['tag1', 'tag2']],
        }),
      ),
      testSent: Type.Boolean({
        description:
          'Retrieved the status of test email sending. (true=Test email has been sent  false=Test email has not been sent)',
        examples: [true],
      }),
      toField: Type.Optional(
        Type.String({
          description: 'Customisation of the "to" field of the campaign',
          examples: ['{FNAME} {LNAME}'],
        }),
      ),
      utmCampaignValue: Type.Optional(
        Type.String({
          description:
            "The utm_campaign value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign, or the campaign name if neither is configured. Only returned when UTM tracking is enabled on the campaign.",
          examples: ['NL_05_2017'],
        }),
      ),
      utmContent: Type.Optional(
        Type.String({
          description:
            "The utm_content value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign. Only returned when UTM tracking is enabled on the campaign and a value is set at one of these levels.",
          examples: ['hero_button'],
        }),
      ),
      utmID: Type.Optional(
        Type.Integer({
          description:
            "Legacy numeric utm_id value applied to the campaign's tracking links. Present only when UTM tracking is enabled on the campaign and the resolved utm_id is numeric (typically the campaign's ID). For customer-supplied non-numeric values (for example `promo_042`), read `utmId` (string) instead. Kept for backward compatibility.",
          examples: [10],
        }),
      ),
      utmId: Type.Optional(
        Type.String({
          description:
            "The utm_id value applied to the campaign's tracking links, returned verbatim as a string. Falls back to your account's global UTM settings when no custom value was set on the campaign. Only returned when UTM tracking is enabled on the campaign and a value is set at one of these levels. Preferred field for new consumers — covers both numeric IDs and customer-supplied non-numeric strings.",
          examples: ['promo_042'],
        }),
      ),
      utmMedium: Type.Optional(
        Type.String({
          description:
            "The utm_medium value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign, or the default `email` if neither is configured. Case is preserved verbatim. Only returned when UTM tracking is enabled on the campaign.",
          examples: ['email'],
        }),
      ),
      utmSource: Type.Optional(
        Type.String({
          description:
            "The utm_source value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign, or the account default (`brevo` or `sendinblue`) if neither is configured. Case is preserved verbatim. Only returned when UTM tracking is enabled on the campaign.",
          examples: ['brevo'],
        }),
      ),
      utmTerm: Type.Optional(
        Type.String({
          description:
            "The utm_term value applied to the campaign's tracking links. Falls back to your account's global UTM settings when no custom value was set on the campaign. Only returned when UTM tracking is enabled on the campaign and a value is set at one of these levels.",
          examples: ['summer_sale'],
        }),
      ),
    }),
  ],
  { ref: 'getExtendedCampaignOverview' },
)

export type GetExtendedCampaignOverview = Static<typeof GetExtendedCampaignOverviewSchema>

export const GetCampaignRecipientsSchema = Type.Object(
  {
    excludedSegments: Type.Optional(
      Type.Array(
        Type.Integer({ description: 'Segment ID excluded from the campaign', examples: [14] }),
        { description: 'Segment IDs excluded from the campaign' },
      ),
    ),
    exclusionLists: Type.Array(
      Type.Integer({ description: 'List IDs excluded of the campaign', examples: [13] }),
    ),
    lists: Type.Array(
      Type.Integer({ description: 'List IDs included in the campaign', examples: [21] }),
    ),
    segments: Type.Optional(
      Type.Array(
        Type.Integer({ description: 'Segment ID included in the campaign', examples: [23] }),
        { description: 'Segment IDs included in the campaign' },
      ),
    ),
  },
  { ref: 'getCampaignRecipients' },
)

export type GetCampaignRecipients = Static<typeof GetCampaignRecipientsSchema>

export const GetDeviceBrowserStatsSchema = Type.Object(
  {
    clickers: Type.Integer({
      description: 'Number of total clicks for the campaign using the particular browser',
      examples: [2665],
    }),
    uniqueClicks: Type.Integer({
      description: 'Number of unique clicks for the campaign using the particular browser',
      examples: [2300],
    }),
    uniqueViews: Type.Integer({
      description: 'Number of unique openings for the campaign using the particular browser',
      examples: [7779],
    }),
    viewed: Type.Integer({
      description: 'Number of openings for the campaign using the particular browser',
      examples: [8999],
    }),
  },
  { ref: 'getDeviceBrowserStats' },
)

export type GetDeviceBrowserStats = Static<typeof GetDeviceBrowserStatsSchema>

export const GetExtendedCampaignStatsSchema = Type.Object(
  {
    campaignStats: Type.Array(GetCampaignStatsSchema, {
      description: 'List-wise statistics of the campaign.',
    }),
    globalStats: GetCampaignStatsSchema,
    linksStats: Type.Record(Type.String(), Type.Integer(), {
      description:
        'Statistics about the number of clicks for each link in the campaign. Keys are the link URLs, values are click counts. Only populated when the `statistics` query parameter is set to `linksStats`.',
      examples: [{ 'http://example.abc.com': 7, 'http://example.domain.com': 10 }],
    }),
    mirrorClick: Type.Integer({ description: 'Number of clicks on mirror link', examples: [120] }),
    remaining: Type.Integer({
      description: 'Number of remaining emails to send',
      examples: [1000],
    }),
    statsByBrowser: Type.Optional(
      Type.Record(Type.String(), GetDeviceBrowserStatsSchema, {
        description:
          'Statistics of the campaign grouped by browser. Only available when retrieving a single campaign with the `statistics` query parameter set to `statsByBrowser`.',
      }),
    ),
    statsByDevice: Type.Optional(
      Type.Object({
        desktop: Type.Optional(
          Type.Record(Type.String(), GetDeviceBrowserStatsSchema, {
            description: 'Statistics of the campaign on the basis of desktop devices',
          }),
        ),
        mobile: Type.Optional(
          Type.Record(Type.String(), GetDeviceBrowserStatsSchema, {
            description: 'Statistics of the campaign on the basis of mobile devices',
          }),
        ),
        tablet: Type.Optional(
          Type.Record(Type.String(), GetDeviceBrowserStatsSchema, {
            description: 'Statistics of the campaign on the basis of tablet devices',
          }),
        ),
        unknown: Type.Optional(
          Type.Record(Type.String(), GetDeviceBrowserStatsSchema, {
            description: 'Statistics of the campaign on the basis of unknown devices',
          }),
        ),
      }),
    ),
    statsByDomain: Type.Optional(
      Type.Record(Type.String(), GetCampaignStatsSchema, {
        description:
          'Statistics of the campaign grouped by email domain. Only populated when the `statistics` query parameter is set to `statsByDomain`.',
      }),
    ),
  },
  { ref: 'getExtendedCampaignStats' },
)

export type GetExtendedCampaignStats = Static<typeof GetExtendedCampaignStatsSchema>

export const AbTestVersionClicksSchema = Type.Array(
  Type.Object({
    clickRate: Type.String({
      description: 'Percentage of clicks of link with respect to total clicks',
      examples: ['40%'],
    }),
    clicksCount: Type.Integer({ description: 'Number of times a link is clicked', examples: [3] }),
    link: Type.String({
      description: 'URL of the link',
      examples: ['https://facbook.com/versionA'],
    }),
  }),
  {
    ref: 'abTestVersionClicks',
    description: 'Information on clicked links for a particular version',
  },
)

export type AbTestVersionClicks = Static<typeof AbTestVersionClicksSchema>

export const AbTestVersionStatsSchema = Type.Object(
  {
    'Version A': Type.String({
      description: 'percentage of an event for version A',
      examples: ['50%'],
    }),
    'Version B': Type.String({
      description: 'percentage of an event for version B',
      examples: ['50%'],
    }),
  },
  { ref: 'abTestVersionStats', description: 'Percentage of a particular event for both versions' },
)

export type AbTestVersionStats = Static<typeof AbTestVersionStatsSchema>

export const SendReportSchema = Type.Object(
  {
    email: Type.Object(
      {
        body: Type.String({
          description: 'Custom text message to be presented in the report email.',
          examples: ['Please find attached the report of our last email campaign.'],
        }),
        to: Type.Array(
          Type.String({
            format: 'email',
            description: 'Email address of the recipient',
            examples: ['jim.suehan@example.com'],
          }),
          { description: 'Email addresses of the recipients' },
        ),
      },
      { description: 'Custom attributes for the report email.' },
    ),
    language: Type.Optional(
      Type.Union(
        [
          Type.Literal('fr'),
          Type.Literal('es'),
          Type.Literal('pt'),
          Type.Literal('it'),
          Type.Literal('de'),
          Type.Literal('en'),
        ],
        {
          description: 'Language of email content for campaign report sending.',
          examples: ['en'],
          default: 'fr',
        },
      ),
    ),
  },
  { ref: 'sendReport' },
)

export type SendReport = Static<typeof SendReportSchema>

export const SendTestEmailSchema = Type.Object(
  {
    emailTo: Type.Optional(
      Type.Array(
        Type.String({
          format: 'email',
          description: 'Email addres of the recipient',
          examples: ['helen.jurger@example.com'],
        }),
        {
          description:
            'List of the email addresses of the recipients whom you wish to send the test mail. _If left empty, the test mail will be sent to your entire test list. You can not send more than 50 test emails per day_.\n',
        },
      ),
    ),
  },
  { ref: 'sendTestEmail' },
)

export type SendTestEmail = Static<typeof SendTestEmailSchema>

export const PostSendFailedSchema = Type.Object(
  {
    blackListedEmails: Type.Optional(
      Type.Array(
        Type.String({
          format: 'email',
          description:
            "Email addresses which are blacklisted. ONLY FOR email-campign's sendTest OR smtp-template's sendTest api's.",
          examples: ['jeff.dean@example.com, jim.sue@example.com'],
        }),
      ),
    ),
    code: Type.String({ description: 'Response code', examples: ['invalid_parameter'] }),
    message: Type.String({
      description: 'Response message',
      examples: ['The email could not be sent to all recipients'],
    }),
    unexistingEmails: Type.Optional(
      Type.Array(
        Type.String({
          format: 'email',
          description:
            'Email addresses you tried to sent an email to, but not existing in your contacts',
          examples: ['matthew.dow@example.com, elisa.carrely@example.com'],
        }),
      ),
    ),
    withoutListEmails: Type.Optional(
      Type.Array(
        Type.String({
          format: 'email',
          description: 'Email addresses you sent an email to, without a contact list',
          examples: ['jeff.dean@example.com, jim.sue@example.com'],
        }),
      ),
    ),
  },
  { ref: 'postSendFailed' },
)

export type PostSendFailed = Static<typeof PostSendFailedSchema>

export const UpdateCampaignStatusSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('suspended'),
          Type.Literal('archive'),
          Type.Literal('darchive'),
          Type.Literal('sent'),
          Type.Literal('queued'),
          Type.Literal('replicate'),
          Type.Literal('replicateTemplate'),
          Type.Literal('cancel'),
          Type.Literal('draft'),
        ],
        {
          description:
            'Note:- **replicateTemplate** status will be available **only for template type campaigns.**\n',
        },
      ),
    ),
  },
  { ref: 'updateCampaignStatus', description: 'Status of the campaign', examples: ['sent'] },
)

export type UpdateCampaignStatus = Static<typeof UpdateCampaignStatusSchema>

export const GetSmsCampaignOverviewSchema = Type.Object(
  {
    content: Type.String({
      description: 'Content of the SMS Campaign',
      examples: ['Visit our Store and get some discount !'],
    }),
    createdAt: Type.String({
      description: 'Creation UTC date-time of the SMS campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      examples: ['2017-06-01T12:30:00Z'],
    }),
    id: Type.Integer({ description: 'ID of the SMS Campaign', examples: [2] }),
    modifiedAt: Type.String({
      description:
        'UTC date-time of last modification of the SMS campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      examples: ['2017-05-01T12:30:00Z'],
    }),
    name: Type.String({ description: 'Name of the SMS Campaign', examples: ['PROMO CODE'] }),
    organisationPrefix: Type.Optional(
      Type.String({
        description:
          'A recognizable prefix added as the Brand Name before the message content. Empty string if not set.',
        examples: ['MyCompany'],
      }),
    ),
    scheduledAt: Type.Optional(
      Type.String({
        description:
          'UTC date-time on which SMS campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format. Empty string if not scheduled.',
        examples: ['2017-06-01T12:30:00Z'],
      }),
    ),
    sender: Type.String({ description: 'Sender of the SMS Campaign', examples: ['MyCompany'] }),
    sentDate: Type.Optional(
      Type.String({
        description:
          "UTC date-time on which the SMS campaign was sent (YYYY-MM-DDTHH:mm:ss.SSSZ). Only available if the campaign status is 'sent'.",
        examples: ['2017-06-01T12:30:00Z'],
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('draft'),
        Type.Literal('sent'),
        Type.Literal('archive'),
        Type.Literal('queued'),
        Type.Literal('suspended'),
        Type.Literal('inProcess'),
      ],
      { description: 'Status of the SMS Campaign', examples: ['draft'] },
    ),
    unsubscribeInstruction: Type.Optional(
      Type.String({
        description:
          'Instructions to unsubscribe from future communications. Empty string if not set.',
        examples: ['send Stop if you want to unsubscribe.'],
      }),
    ),
  },
  { ref: 'getSmsCampaignOverview' },
)

export type GetSmsCampaignOverview = Static<typeof GetSmsCampaignOverviewSchema>

export const GetSmsCampaignStatsSchema = Type.Object(
  {
    answered: Type.Integer({ description: 'Number of replies to the SMS', examples: [2] }),
    delivered: Type.Integer({ description: 'Number of delivered SMS', examples: [2987] }),
    hardBounces: Type.Integer({ description: 'Number of hardbounced SMS', examples: [1] }),
    processing: Type.Integer({ description: 'Number of processing SMS', examples: [0] }),
    sent: Type.Integer({ description: 'Number of sent SMS', examples: [3000] }),
    softBounces: Type.Integer({ description: 'Number of softbounced SMS', examples: [3] }),
    unsubscriptions: Type.Integer({ description: 'Number of unsubscription SMS', examples: [3] }),
  },
  { ref: 'getSmsCampaignStats' },
)

export type GetSmsCampaignStats = Static<typeof GetSmsCampaignStatsSchema>

export const WhatsappCampStatsSchema = Type.Object(
  {
    delivered: Type.Integer({ examples: [3] }),
    notSent: Type.Integer({ examples: [4] }),
    read: Type.Integer({ examples: [2] }),
    sent: Type.Integer({ examples: [3] }),
    unsubscribe: Type.Integer({ examples: [0] }),
  },
  { ref: 'WhatsappCampStats' },
)

export type WhatsappCampStats = Static<typeof WhatsappCampStatsSchema>

export const VariablesItemsSchema = Type.Object(
  {
    datatype: Type.Optional(Type.String({ examples: ['text'] })),
    default: Type.Optional(Type.String({ examples: ['INVALID_HEADER'] })),
    name: Type.Optional(Type.String({ examples: ['FIRSTNAME'] })),
  },
  { ref: 'variablesItems' },
)

export type VariablesItems = Static<typeof VariablesItemsSchema>

export const CompanySchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Object(
        {},
        {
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
        },
      ),
    ),
    id: Type.Optional(
      Type.String({ description: 'Unique company id', examples: ['629475917295261d9b1f4403'] }),
    ),
    linkedContactsIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'Contact ids for contacts linked to this company',
        examples: [[1, 2, 3]],
      }),
    ),
    linkedDealsIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Deal ids for deals linked to this company',
        examples: [
          ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
        ],
      }),
    ),
  },
  { ref: 'Company', description: 'Company Details' },
)

export type Company = Static<typeof CompanySchema>

export const DealSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'Unique deal id', examples: ['629475917295261d9b1f4403'] }),
    ),
    attributes: Type.Optional(
      Type.Object(
        {},
        {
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
        },
      ),
    ),
    linkedContactsIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'Contact ids for contacts linked to this deal',
        examples: [[1, 2, 3]],
      }),
    ),
    linkedCompaniesIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Companies ids for companies linked to this deal',
        examples: [
          ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
        ],
      }),
    ),
  },
  { ref: 'Deal', description: 'Deal Details' },
)

export type Deal = Static<typeof DealSchema>

export const FileDataSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'Unique file id', examples: ['61a5ce58c5d4795761045991'] }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of uploaded file', examples: ['example.png'] }),
    ),
    authorId: Type.Optional(
      Type.String({
        description: 'Account id of user which created the file',
        examples: ['61a5ce58c5d4795761045991'],
      }),
    ),
    contactId: Type.Optional(
      Type.Integer({
        description: 'Contact id of contact on which file is uploaded',
        examples: [1],
      }),
    ),
    dealId: Type.Optional(
      Type.String({
        description: 'Deal id linked to a file',
        examples: ['61a5ce58c5d4795761045991'],
      }),
    ),
    companyId: Type.Optional(
      Type.String({
        description: 'Company id linked to a file',
        examples: ['61a5ce58c5d4795761045991'],
      }),
    ),
    size: Type.Optional(Type.Integer({ description: 'Size of file in bytes', examples: [10] })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'File created date/time',
        examples: ['2017-05-01T17:05:03.000Z'],
      }),
    ),
  },
  { ref: 'FileData', description: 'File data that is uploaded' },
)

export type FileData = Static<typeof FileDataSchema>

export const NoteSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'Unique note Id', examples: ['61a5cd07ca1347c82306ad09'] }),
    ),
    text: Type.String({
      minLength: 1,
      maxLength: 10000,
      description:
        'Content of the note. Supports HTML for rich text formatting. Supported tags include: `<p>` (paragraph), `<b>` / `<strong>` (bold), `<i>` / `<em>` (italic), `<u>` (underline), `<br>` (line break), `<a href="...">` (labelled hyperlink). Example labelled link: `<a href="https://example.com">Link text</a>`.',
      examples: [
        '<p>Meeting notes: <b>Action item</b> - visit <a href="https://www.brevo.com/">Brevo</a> for details.</p>',
      ],
    }),
    contactIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'Contact ids linked to a note',
        examples: [[247, 1, 2]],
      }),
    ),
    companyIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Company ids linked to a note',
        examples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']],
      }),
    ),
    dealIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Deal ids linked to a note',
        examples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']],
      }),
    ),
    authorId: Type.Optional(
      Type.Object(
        {},
        {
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
        },
      ),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Note created date/time',
        examples: ['2017-05-01T17:05:03.000Z'],
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Note updated date/time',
        examples: ['2017-05-01T17:05:03.000Z'],
      }),
    ),
  },
  { ref: 'Note', description: 'Note Details' },
)

export type Note = Static<typeof NoteSchema>

export const NoteDataSchema = Type.Object(
  {
    companyIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Company Ids linked to a note',
        examples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']],
      }),
    ),
    contactIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'Contact Ids linked to a note',
        examples: [[247, 1, 2]],
      }),
    ),
    dealIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Deal Ids linked to a note',
        examples: [['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991']],
      }),
    ),
    text: Type.String({
      minLength: 1,
      maxLength: 10000,
      description:
        'Content of the note. Supports HTML for rich text formatting. Supported tags include: `<p>` (paragraph), `<b>` / `<strong>` (bold), `<i>` / `<em>` (italic), `<u>` (underline), `<br>` (line break), `<a href="...">` (labelled hyperlink). Example labelled link: `<a href="https://example.com">Link text</a>`.',
      examples: [
        '<p>Meeting notes: <b>Action item</b> - visit <a href="https://www.brevo.com/">Brevo</a> for details.</p>',
      ],
    }),
  },
  { ref: 'NoteData', description: 'Note data to be saved' },
)

export type NoteData = Static<typeof NoteDataSchema>

export const PipelineSchema = Type.Object(
  {
    pipeline: Type.Optional(
      Type.String({ description: 'Pipeline id', examples: ['5ea675e3da0dd085acaea610'] }),
    ),
    pipeline_name: Type.Optional(
      Type.String({ description: 'Pipeline Name', examples: ['Sales Pipeline'] }),
    ),
    stages: Type.Optional(
      Type.Array(
        Type.Object(
          {
            id: Type.Optional(
              Type.String({
                description: 'Stage id',
                examples: ['9e577ff7-8e42-4ab3-be26-2b5e01b42518'],
              }),
            ),
            name: Type.Optional(Type.String({ description: 'Stage name', examples: ['New'] })),
          },
          { description: 'Stage details' },
        ),
        { description: 'List of pipeline stages' },
      ),
    ),
  },
  { ref: 'Pipeline', description: 'Pipeline details with stages' },
)

export type Pipeline = Static<typeof PipelineSchema>

export const PipelinesSchema = Type.Array(PipelineSchema, {
  ref: 'Pipelines',
  description: 'List of pipeline',
})

export type Pipelines = Static<typeof PipelinesSchema>

export const TaskSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'Unique task id', examples: ['61a5cd07ca1347c82306ad06'] }),
    ),
    taskTypeId: Type.String({
      description: 'Id for type of task e.g Call / Email / Meeting etc.',
      examples: ['61a5cd07ca1347c82306ad09'],
    }),
    name: Type.String({ description: 'Name of task', examples: ['Task: Connect with client'] }),
    companiesIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Companies ids for companies a task is linked to',
        examples: [
          ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
        ],
      }),
    ),
    dealsIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Deal ids for deals a task is linked to',
        examples: [
          ['61a5ce58c5d4795761045990', '61a5ce58c5d4795761045991', '61a5ce58c5d4795761045992'],
        ],
      }),
    ),
    contactsIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'Contact ids for contacts linked to this task',
        examples: [[1, 2, 3]],
      }),
    ),
    assignToId: Type.Optional(
      Type.String({
        description: 'Account id of the user assigned to this task',
        examples: ['5faab4b7f195bb3c4c31e62a'],
      }),
    ),
    date: Type.String({
      format: 'date-time',
      description: 'Task due date and time',
      examples: ['2021-11-01T17:44:54.668Z'],
    }),
    notes: Type.Optional(
      Type.String({
        description: 'Notes added to a task',
        examples: ['In communication with client for resolution of queries.'],
      }),
    ),
    done: Type.Optional(
      Type.Boolean({ description: 'Whether the task is marked as done', examples: [false] }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Task creation date/time',
        examples: ['2021-11-01T17:44:54.668Z'],
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Task last update date/time',
        examples: ['2021-11-01T17:44:54.668Z'],
      }),
    ),
  },
  { ref: 'Task', description: 'Task Details' },
)

export type Task = Static<typeof TaskSchema>

export const TaskReminderSchema = Type.Object(
  {
    types: Type.Array(Type.Union([Type.Literal('email'), Type.Literal('push')]), {
      description: 'Type of task reminder e.g email, push',
      examples: [['email']],
    }),
    unit: Type.Union(
      [Type.Literal('minutes'), Type.Literal('hours'), Type.Literal('weeks'), Type.Literal('days')],
      { description: 'Unit of time before reminder is to be sent' },
    ),
    value: Type.Integer({
      description: 'Value of time unit before reminder is to be sent',
      examples: [10],
    }),
  },
  { ref: 'TaskReminder', description: 'Task reminder date/time for a task' },
)

export type TaskReminder = Static<typeof TaskReminderSchema>

export const GetSmtpTemplateOverviewSchema = Type.Object(
  {
    createdAt: Type.String({
      description: 'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      examples: ['2017-05-01T12:30:00Z'],
    }),
    doiTemplate: Type.Optional(
      Type.Boolean({
        description:
          'It is true if template is a valid Double opt-in (DOI) template, otherwise it is false. This field will be available only in case of single template detail call.',
        examples: [false],
      }),
    ),
    htmlContent: Type.String({
      description: 'HTML content of the template',
      examples: ['Your order n°xxxxx has been confirmed. Thanks for your purchase.'],
    }),
    id: Type.Integer({ description: 'ID of the template', examples: [4] }),
    isActive: Type.Boolean({
      description: 'Status of template (true=active, false=inactive)',
      examples: [true],
    }),
    modifiedAt: Type.String({
      description: 'Last modification UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
      examples: ['2017-05-12T12:30:00Z'],
    }),
    name: Type.String({
      description: 'Name of the template',
      examples: ['Order Confirmation - EN'],
    }),
    replyTo: Type.String({
      format: 'email',
      description: 'Email defined as the "Reply to" for the template',
      examples: ['replyto@domain.com'],
    }),
    sender: Type.Object({
      email: Type.Optional(
        Type.String({
          format: 'email',
          description: 'From email for the template',
          examples: ['contact@myshop.fr'],
        }),
      ),
      id: Type.Optional(Type.String({ description: 'Sender id of the template', examples: [43] })),
      name: Type.Optional(
        Type.String({
          description: 'Sender name for the template',
          examples: ['Mary from MyShop'],
        }),
      ),
    }),
    subject: Type.String({
      description: 'Subject of the template',
      examples: ['Thanks for your order !'],
    }),
    tag: Type.String({ description: 'Tag of the template', examples: ['sports'] }),
    testSent: Type.Boolean({
      description:
        'Status of test sending for the template (true=test email has been sent, false=test email has not been sent)',
      examples: [true],
    }),
    toField: Type.String({
      description: 'Customisation of the "to" field for the template',
      examples: ['{FIRSTNAME} {LASTNAME}'],
    }),
    customTemplateId: Type.Optional(
      Type.String({
        description:
          'Custom template identifier, if one was assigned during template creation. Only present when the template has a custom ID.',
        examples: ['my-custom-template-001'],
      }),
    ),
  },
  { ref: 'getSmtpTemplateOverview' },
)

export type GetSmtpTemplateOverview = Static<typeof GetSmtpTemplateOverviewSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const SendTransacSmsSchema = Type.Intersect(
  [
    Type.Object({
      organisationPrefix: Type.Optional(
        Type.String({
          description:
            'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
          examples: ['MyCompany'],
        }),
      ),
      recipient: Type.String({
        description:
          "Mobile number to send SMS with the country code. Must contain between 6 and 15 digits, optionally prefixed with '+'.\n",
        examples: ['33689965433'],
      }),
      sender: Type.String({
        maxLength: 15,
        description:
          'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters.** Alphanumeric sender names (up to 11 characters) must contain only letters and digits. Numeric sender names (12-15 characters) must contain only digits.\n',
        examples: ['MyShop'],
      }),
      tag: Type.Optional(
        Type.Union([Type.String(), Type.Array(Type.String(), { maxItems: 10 })], {
          description:
            'Tag of the message. Can be a single string or an array of strings (maximum 10 tags). Each tag must be a non-empty string.\n',
          examples: ['accountValidation'],
        }),
      ),
      type: Type.Optional(
        Type.Union([Type.Literal('transactional'), Type.Literal('marketing')], {
          description:
            'Type of the SMS. Marketing SMS messages are those sent typically with marketing content. Transactional SMS messages are sent to individuals and are triggered in response to some action, such as a sign-up, purchase, etc.',
          examples: ['marketing'],
          default: 'transactional',
        }),
      ),
      unicodeEnabled: Type.Optional(
        Type.Boolean({
          description:
            'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
          examples: [true],
          default: false,
        }),
      ),
      webUrl: Type.Optional(
        Type.String({
          description: 'Webhook to call for each event triggered by the message (delivered etc.)',
          examples: ['http://requestb.in/173lyyx1'],
        }),
      ),
      params: Type.Optional(
        Type.Record(Type.String(), Type.Any(), {
          description:
            'Pass the set of attributes to customize the template. For example, {"FNAME":"Joe", "LNAME":"Doe"}. These are the placeholder variables in the template that will be replaced with the corresponding values passed in the params object. Applicable only if `templateId` is used.',
          examples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
        }),
      ),
    }),
    Type.Union([
      Type.Object(
        {
          templateId: Type.Integer({
            description:
              "Template ID to send SMS with the template. When provided, overrides the content parameter. Mandatory if 'content' is not passed.",
            examples: [123],
          }),
          content: Type.Optional(Type.Any()),
        },
        { description: 'Send SMS using a template ID.' },
      ),
      Type.Object(
        {
          content: Type.String({
            description:
              "Content of the message. If more than **160 characters** long, will be sent as multiple text messages. Mandatory if 'templateId' is not passed, ignored if 'templateId' is passed.\n",
            examples: ['Enter this code:CCJJG8 to validate your account'],
          }),
          templateId: Type.Optional(Type.Any()),
        },
        { description: 'Send SMS using direct content.' },
      ),
    ]),
  ],
  { ref: 'sendTransacSms' },
)

export type SendTransacSms = Static<typeof SendTransacSmsSchema>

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
        toStandardSchemaV1(
          Type.Object({
            code: Type.Union(
              [
                Type.Literal('invalid_parameter'),
                Type.Literal('missing_parameter'),
                Type.Literal('out_of_range'),
                Type.Literal('campaign_processing'),
                Type.Literal('campaign_sent'),
                Type.Literal('document_not_found'),
                Type.Literal('not_enough_credits'),
                Type.Literal('permission_denied'),
                Type.Literal('duplicate_parameter'),
                Type.Literal('duplicate_request'),
                Type.Literal('method_not_allowed'),
                Type.Literal('unauthorized'),
                Type.Literal('account_under_validation'),
                Type.Literal('not_acceptable'),
                Type.Literal('bad_request'),
                Type.Literal('unprocessable_entity'),
                Type.Literal('Domain does not exist'),
                Type.Literal('Contact email not found'),
                Type.Literal('Attribute not found'),
                Type.Literal('Category id not found'),
                Type.Literal('Invalid parameters passed'),
                Type.Literal('Record(s) for identifier not found'),
                Type.Literal('Returned when query params are invalid'),
                Type.Literal('Returned when invalid data posted'),
                Type.Literal('Feed not found'),
                Type.Literal('Campaign ID not found'),
                Type.Literal('api-key not found'),
                Type.Literal('DMARC policy requires domain authentication'),
                Type.Literal('DNS records not properly configured'),
                Type.Literal('Invalid OTP code provided'),
                Type.Literal('OTP code has expired'),
                Type.Literal('Domain already exists in your account'),
                Type.Literal('The sum of all IP weights must equal 100'),
                Type.Literal('Authentication failed'),
                Type.Literal('Insufficient credits'),
                Type.Literal('Request already processed'),
              ],
              {
                description: 'Error code displayed in case of a failure',
                examples: ['method_not_allowed'],
              },
            ),
            message: Type.String({
              description: 'Readable message associated to the failure',
              examples: ['POST Method is not allowed on this path'],
            }),
          }),
        ),
      ),
    },
  },
  description: 'bad request',
}
export const CreateModelResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            id: Type.Integer({ description: 'ID of the object created', examples: [5] }),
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
        toStandardSchemaV1(
          Type.Object({
            processId: Type.Integer({ description: 'Id of the process created', examples: [78] }),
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
      schema: resolver(toStandardSchemaV1(BatchAcceptedResponseSchema)),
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
      schema: resolver(toStandardSchemaV1(BatchEventsResponseSchema)),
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
      schema: resolver(toStandardSchemaV1(BatchEventsResponseSchema)),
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
