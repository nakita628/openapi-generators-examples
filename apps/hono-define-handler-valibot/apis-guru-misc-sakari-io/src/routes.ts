import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccountIdSchema = v.string()

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const EventTypeSchema = v.pipe(
  v.picklist(['account', 'messageStatus', 'messageIncoming']),
  v.metadata({ examples: ['message'] }),
)

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const AccountEventSchema = v.partial(
  v.object({ accountId: AccountIdSchema, type: EventTypeSchema }),
)

export type AccountEvent = v.InferOutput<typeof AccountEventSchema>

export const AccountEventPayloadSchema = v.partial(v.object({ balance: v.number() }))

export type AccountEventPayload = v.InferOutput<typeof AccountEventPayloadSchema>

export const AttributeFilterSchema = v.partial(
  v.object({
    comparator: v.picklist(['=', '<', '<=', '>', '>=', '!=']),
    name: v.string(),
    value: v.string(),
  }),
)

export type AttributeFilter = v.InferOutput<typeof AttributeFilterSchema>

export const CampaignSchema = v.partial(v.object({ id: v.string() }))

export type Campaign = v.InferOutput<typeof CampaignSchema>

export const CampaignRequestSchema = v.partial(
  v.object({
    filters: v.partial(
      v.object({
        attributes: v.array(v.string()),
        contacts: v.array(v.string()),
        tags: v.array(v.string()),
      }),
    ),
    template: v.string(),
    trigger: v.partial(
      v.object({
        code: v.pipe(
          v.picklist(['M', 'S', 'FU']),
          v.description(
            'Campaign type specifies how it sources contacts and what event triggers its execution  Sort order\n  * `M` - Manual\n  * `S` - Scheduled\n  * `FU` - File Upload\n',
          ),
        ),
      }),
    ),
  }),
)

export type CampaignRequest = v.InferOutput<typeof CampaignRequestSchema>

export const CampaignResponseSchema = v.partial(
  v.object({ data: CampaignSchema, success: v.boolean() }),
)

export type CampaignResponse = v.InferOutput<typeof CampaignResponseSchema>

export const PaginatedResponseSchema = v.partial(
  v.object({
    error: v.partial(v.object({ code: v.string(), message: v.string() })),
    pagination: v.partial(
      v.object({
        limit: v.pipe(v.number(), v.integer()),
        offset: v.pipe(v.number(), v.integer()),
        totalCount: v.pipe(v.number(), v.integer()),
      }),
    ),
    success: v.boolean(),
  }),
)

export type PaginatedResponse = v.InferOutput<typeof PaginatedResponseSchema>

export const CampaignsResponseSchema = v.intersect([
  PaginatedResponseSchema,
  v.partial(v.object({ data: v.array(CampaignSchema) })),
])

export type CampaignsResponse = v.InferOutput<typeof CampaignsResponseSchema>

export const ContactIdentifiersSchema = v.partial(
  v.object({
    email: v.pipe(v.string(), v.metadata({ examples: ['chris@sakari.io'] })),
    firstName: v.pipe(v.string(), v.metadata({ examples: ['Chris'] })),
    id: v.string(),
    lastName: v.pipe(v.string(), v.metadata({ examples: ['Bloggs'] })),
    mobile: v.partial(
      v.object({
        country: v.string(),
        number: v.pipe(v.string(), v.metadata({ examples: ['123-456-7890'] })),
      }),
    ),
  }),
)

export type ContactIdentifiers = v.InferOutput<typeof ContactIdentifiersSchema>

export const TagSchema = v.partial(v.object({ tag: v.string(), visible: v.boolean() }))

export type Tag = v.InferOutput<typeof TagSchema>

export const ContactRequestSchema = v.intersect([
  ContactIdentifiersSchema,
  v.partial(v.object({ attributes: v.object({}), tags: v.array(TagSchema) })),
])

export type ContactRequest = v.InferOutput<typeof ContactRequestSchema>

export const UpdatedSchema = v.partial(
  v.object({
    at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    by: v.partial(
      v.object({
        firstName: v.pipe(v.string(), v.metadata({ examples: ['Joe'] })),
        id: v.string(),
        lastName: v.pipe(v.string(), v.metadata({ examples: ['Bloggs'] })),
      }),
    ),
  }),
)

export type Updated = v.InferOutput<typeof UpdatedSchema>

export const ErrorSchema = v.partial(
  v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['CONT-010'] })),
    description: v.pipe(
      v.string(),
      v.metadata({ examples: ['Contact has requested no further communication'] }),
    ),
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ContactSchema = v.intersect([
  ContactRequestSchema,
  v.partial(
    v.object({
      created: UpdatedSchema,
      error: ErrorSchema,
      updated: UpdatedSchema,
      valid: v.boolean(),
    }),
  ),
])

export type Contact = v.InferOutput<typeof ContactSchema>

export const ContactResponseSchema = v.object({
  data: v.optional(ContactSchema),
  success: v.optional(v.boolean(), true),
})

export type ContactResponse = v.InferOutput<typeof ContactResponseSchema>

export const ContactUploadResponseSchema = v.object({
  data: v.optional(
    v.partial(
      v.object({
        contacts: v.pipe(v.array(ContactSchema), v.description('Uploaded contacts')),
        errors: v.pipe(v.array(ContactSchema), v.description('Contacts that failed validation')),
        inserted: v.pipe(v.number(), v.integer()),
        submitted: v.pipe(v.number(), v.integer()),
        success: v.pipe(v.number(), v.integer()),
        updated: v.pipe(v.number(), v.integer()),
      }),
    ),
  ),
  success: v.optional(v.boolean(), true),
})

export type ContactUploadResponse = v.InferOutput<typeof ContactUploadResponseSchema>

export const ContactsResponseSchema = v.intersect([
  PaginatedResponseSchema,
  v.partial(v.object({ data: v.array(ContactSchema) })),
])

export type ContactsResponse = v.InferOutput<typeof ContactsResponseSchema>

export const MessageSchema = v.partial(
  v.object({
    contact: ContactIdentifiersSchema,
    conversation: v.partial(v.object({ id: v.string() })),
    created: UpdatedSchema,
    error: ErrorSchema,
    id: v.string(),
    media: v.pipe(
      v.array(v.partial(v.object({ filename: v.string(), type: v.string(), url: v.string() }))),
      v.description('List of media objects attached to message'),
    ),
    message: v.string(),
    outgoing: v.boolean(),
    phoneNumber: v.pipe(v.string(), v.metadata({ examples: ['+1234567890'] })),
    price: v.number(),
    read: v.boolean(),
    segments: v.number(),
    status: v.string(),
    template: v.string(),
    updated: UpdatedSchema,
  }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const PhoneNumberSchema = v.partial(
  v.object({ active: v.boolean(), country: v.string(), number: v.string() }),
)

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const ConversationSchema = v.partial(
  v.object({
    closed: v.boolean(),
    contact: ContactIdentifiersSchema,
    created: UpdatedSchema,
    id: v.string(),
    lastMessage: MessageSchema,
    phoneNumber: PhoneNumberSchema,
    unread: v.array(v.string()),
    updated: UpdatedSchema,
  }),
)

export type Conversation = v.InferOutput<typeof ConversationSchema>

export const ConversationResponseSchema = v.partial(
  v.object({ data: ConversationSchema, success: v.boolean() }),
)

export type ConversationResponse = v.InferOutput<typeof ConversationResponseSchema>

export const ConversationsResponseSchema = v.intersect([
  PaginatedResponseSchema,
  v.partial(v.object({ data: v.array(ConversationSchema) })),
])

export type ConversationsResponse = v.InferOutput<typeof ConversationsResponseSchema>

export const ErrorResponseSchema = v.object({
  error: v.optional(
    v.partial(
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['CONV-001'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Invalid conversation id'] })),
      }),
    ),
  ),
  success: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
})

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const MessageEventPayloadSchema = v.partial(
  v.object({
    contact: ContactIdentifiersSchema,
    error: v.string(),
    message: v.string(),
    status: v.string(),
  }),
)

export type MessageEventPayload = v.InferOutput<typeof MessageEventPayloadSchema>

export const EventSchema = v.partial(
  v.object({
    accountId: AccountIdSchema,
    data: v.union([AccountEventPayloadSchema, MessageEventPayloadSchema]),
    eventId: v.string(),
    type: EventTypeSchema,
  }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const MessageResponseSchema = v.partial(
  v.object({ data: MessageSchema, success: v.boolean() }),
)

export type MessageResponse = v.InferOutput<typeof MessageResponseSchema>

export const MessagesResponseSchema = v.intersect([
  PaginatedResponseSchema,
  v.partial(v.object({ data: v.array(MessageSchema) })),
])

export type MessagesResponse = v.InferOutput<typeof MessagesResponseSchema>

export const SendMessagesRequestSchema = v.partial(
  v.object({
    contacts: v.array(ContactRequestSchema),
    conversationStrategy: v.string(),
    conversations: v.pipe(
      v.array(v.string()),
      v.description('List of conversation ids to send messages to'),
    ),
    filters: v.partial(v.object({ attributes: v.array(v.object({})), tags: v.array(v.string()) })),
    media: v.pipe(
      v.array(v.partial(v.object({ url: v.string() }))),
      v.description('List of media objects to attach to message'),
    ),
    phoneNumberFilter: v.partial(v.object({ group: v.partial(v.object({ id: v.string() })) })),
    template: v.string(),
    type: v.picklist(['SMS', 'MMS']),
  }),
)

export type SendMessagesRequest = v.InferOutput<typeof SendMessagesRequestSchema>

export const SendMessagesResponseSchema = v.partial(
  v.object({
    data: v.partial(
      v.object({
        estimatedPrice: v.number(),
        invalid: v.array(ContactSchema),
        jobId: v.string(),
        messages: v.array(MessageSchema),
        requested: v.pipe(v.number(), v.integer()),
        valid: v.pipe(v.number(), v.integer()),
      }),
    ),
  }),
)

export type SendMessagesResponse = v.InferOutput<typeof SendMessagesResponseSchema>

export const ShareFileResponseSchema = v.partial(
  v.object({
    data: v.partial(
      v.object({
        expires: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        link: v.string(),
      }),
    ),
    success: v.boolean(),
  }),
)

export type ShareFileResponse = v.InferOutput<typeof ShareFileResponseSchema>

export const TemplateRequestSchema = v.partial(
  v.object({
    name: v.string(),
    template: v.pipe(
      v.string(),
      v.metadata({ examples: ['Hi {{{firstName}}}. Grab 20% off today only at ABC Shoes'] }),
    ),
    type: v.pipe(v.picklist(['SMS', 'Web']), v.metadata({ examples: ['SMS'] })),
  }),
)

export type TemplateRequest = v.InferOutput<typeof TemplateRequestSchema>

export const TemplateSchema = v.intersect([
  TemplateRequestSchema,
  v.partial(v.object({ id: v.string() })),
])

export type Template = v.InferOutput<typeof TemplateSchema>

export const TemplateResponseSchema = v.partial(
  v.object({ data: TemplateSchema, success: v.boolean() }),
)

export type TemplateResponse = v.InferOutput<typeof TemplateResponseSchema>

export const TemplatesResponseSchema = v.intersect([
  PaginatedResponseSchema,
  v.partial(v.object({ data: v.array(TemplateSchema) })),
])

export type TemplatesResponse = v.InferOutput<typeof TemplatesResponseSchema>

export const TokenRequestSchema = v.partial(
  v.object({
    client_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['00000000-0000-0000-0000-00000000000'] }),
    ),
    client_secret: v.pipe(
      v.string(),
      v.metadata({ examples: ['00000000-0000-0000-0000-00000000000'] }),
    ),
    grant_type: v.pipe(v.string(), v.metadata({ examples: ['client_credentials'] })),
  }),
)

export type TokenRequest = v.InferOutput<typeof TokenRequestSchema>

export const TokenResponseSchema = v.partial(
  v.object({ access_token: v.string(), token_type: v.string() }),
)

export type TokenResponse = v.InferOutput<typeof TokenResponseSchema>

export const WebhookSchema = v.partial(
  v.object({
    eventTypes: v.array(
      v.picklist([
        'message-received',
        'message-status',
        'message-sent',
        'conversation-closed',
        'contact-created',
        'contact-updated',
        'contact-removed',
      ]),
    ),
    url: v.string(),
  }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const WebhookResponseSchema = v.partial(
  v.object({ data: WebhookSchema, success: v.boolean() }),
)

export type WebhookResponse = v.InferOutput<typeof WebhookResponseSchema>

export const WebhooksResponseSchema = v.intersect([
  PaginatedResponseSchema,
  v.partial(v.object({ data: v.array(WebhookSchema) })),
])

export type WebhooksResponse = v.InferOutput<typeof WebhooksResponseSchema>

export const AccountIdParamsSchema = v.string()
export const ContactIdFilterParamsSchema = v.string()
export const ConversationIdFilterParamsSchema = v.string()
export const EmailParamsSchema = v.string()
export const EmailFilterParamsSchema = v.string()
export const FirstNameParamsSchema = v.string()
export const FirstNameFilterParamsSchema = v.string()
export const LastNameParamsSchema = v.string()
export const LastNameFilterParamsSchema = v.string()
export const LimitParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
  v.minValue(1n),
  v.maxValue(100n),
)
export const MobileParamsSchema = v.string()
export const MobileFilterParamsSchema = v.string()
export const NameFilterParamsSchema = v.string()
export const OffsetParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
  v.minValue(0n),
)
export const TagsParamsSchema = v.string()
export const TagsFilterParamsSchema = v.string()

export const SakariAuthSecurityScheme = {
  flows: {
    clientCredentials: { scopes: { 'messages:send': 'Send messages' }, tokenUrl: '/oauth2/token' },
  },
  type: 'oauth2',
}

export const ContactRequestBody = {
  content: { 'application/json': { schema: ContactRequestSchema } },
  description: 'Pet object that needs to be added to the store',
  required: true,
}
export const ContactsRequestBody = {
  content: { 'application/json': { schema: v.array(ContactRequestSchema) } },
  description: 'List of contacts',
  required: true,
}

export const postOauth2TokenHandler = defineHandler({
  json: TokenRequestSchema,
  response: TokenResponseSchema,
})

export const getV1AccountsAccountIdCampaignsHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(100n),
      ),
      name: v.string(),
    }),
  ),
  response: CampaignsResponseSchema,
})

export const postV1AccountsAccountIdCampaignsHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  json: CampaignRequestSchema,
  response: CampaignResponseSchema,
})

export const getV1AccountsAccountIdCampaignsCampaignIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), campaignId: v.string() }),
  response: CampaignResponseSchema,
})

export const putV1AccountsAccountIdCampaignsCampaignIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), campaignId: v.string() }),
  response: CampaignResponseSchema,
})

export const deleteV1AccountsAccountIdCampaignsCampaignIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), campaignId: v.string() }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getV1AccountsAccountIdContactsHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(100n),
      ),
      firstName: v.string(),
      lastName: v.string(),
      mobile: v.string(),
      email: v.string(),
      tags: v.string(),
    }),
  ),
  response: ContactsResponseSchema,
})

export const postV1AccountsAccountIdContactsHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(v.object({ mergeStrategy: v.picklist(['append', 'core', 'remove']) })),
  json: ContactRequestSchema,
  response: v.union([ContactsResponseSchema, ContactUploadResponseSchema]),
})

export const getV1AccountsAccountIdContactsContactIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), contactId: v.string() }),
  response: ContactResponseSchema,
})

export const putV1AccountsAccountIdContactsContactIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), contactId: v.string() }),
  response: ContactResponseSchema,
})

export const deleteV1AccountsAccountIdContactsContactIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), contactId: v.string() }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getV1AccountsAccountIdConversationsHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(100n),
      ),
    }),
  ),
  response: ConversationsResponseSchema,
})

export const getV1AccountsAccountIdConversationsConversationIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), conversationId: v.string() }),
  response: ConversationResponseSchema,
})

export const putV1AccountsAccountIdConversationsConversationIdCloseHandler = defineHandler({
  param: v.object({ accountId: v.string(), conversationId: v.string() }),
  response: ConversationResponseSchema,
})

export const getV1AccountsAccountIdMessagesHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(100n),
      ),
      contactId: v.string(),
      conversationId: v.string(),
    }),
  ),
  response: MessagesResponseSchema,
})

export const postV1AccountsAccountIdMessagesHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  json: SendMessagesRequestSchema,
  response: SendMessagesResponseSchema,
})

export const getV1AccountsAccountIdMessagesMessageIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), messageId: v.string() }),
  response: MessageResponseSchema,
})

export const getV1AccountsAccountIdTemplatesHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(100n),
      ),
      name: v.string(),
    }),
  ),
  response: TemplatesResponseSchema,
})

export const postV1AccountsAccountIdTemplatesHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  json: TemplateRequestSchema,
  response: TemplatesResponseSchema,
})

export const getV1AccountsAccountIdTemplatesTemplateIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), templateId: v.string() }),
  response: TemplateResponseSchema,
})

export const putV1AccountsAccountIdTemplatesTemplateIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), templateId: v.string() }),
  response: TemplateResponseSchema,
})

export const deleteV1AccountsAccountIdTemplatesTemplateIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), templateId: v.string() }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getV1AccountsAccountIdWebhooksHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  response: WebhooksResponseSchema,
})

export const postV1AccountsAccountIdWebhooksHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  json: v.pipe(
    v.looseObject({
      eventTypes: v.optional(
        v.array(
          v.picklist([
            'contact-created',
            'contact-updated',
            'contact-removed',
            'message-received',
            'message-sent',
            'message-status',
            'conversation-started',
            'contact-opt-out',
            'contact-opt-in',
            'list-opt-out',
            'list-opt-in',
          ]),
        ),
      ),
      url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.metadata({ examples: ['https://myserver.com/send/callback/here'] }),
        ),
      ),
    }),
    v.check((input) => ['callbackUrl'].every((key) => key in input)),
  ),
  response: WebhookResponseSchema,
})

export const deleteV1AccountsAccountIdWebhooksUrlHandler = defineHandler({
  param: v.object({ accountId: v.string(), url: v.string() }),
})

export const postV1ToolsSharefileHandler = defineHandler({
  form: v.partial(v.object({ media: v.file() })),
  response: ShareFileResponseSchema,
})
