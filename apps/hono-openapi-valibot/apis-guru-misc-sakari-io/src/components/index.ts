import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AccountIdSchema = v.pipe(v.string(), v.metadata({ ref: 'AccountId' }))

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const EventTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['account', 'messageStatus', 'messageIncoming']),
    v.metadata({ examples: ['message'] }),
  ),
  v.metadata({ ref: 'EventType' }),
)

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const AccountEventSchema = v.pipe(
  v.partial(v.object({ accountId: AccountIdSchema, type: EventTypeSchema })),
  v.metadata({ ref: 'AccountEvent' }),
)

export type AccountEvent = v.InferOutput<typeof AccountEventSchema>

export const AccountEventPayloadSchema = v.pipe(
  v.partial(v.object({ balance: v.number() })),
  v.metadata({ ref: 'AccountEventPayload' }),
)

export type AccountEventPayload = v.InferOutput<typeof AccountEventPayloadSchema>

export const AttributeFilterSchema = v.pipe(
  v.partial(
    v.object({
      comparator: v.picklist(['=', '<', '<=', '>', '>=', '!=']),
      name: v.string(),
      value: v.string(),
    }),
  ),
  v.metadata({ ref: 'AttributeFilter' }),
)

export type AttributeFilter = v.InferOutput<typeof AttributeFilterSchema>

export const CampaignSchema = v.pipe(
  v.partial(v.object({ id: v.string() })),
  v.metadata({ ref: 'Campaign' }),
)

export type Campaign = v.InferOutput<typeof CampaignSchema>

export const CampaignRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CampaignRequest' }),
)

export type CampaignRequest = v.InferOutput<typeof CampaignRequestSchema>

export const CampaignResponseSchema = v.pipe(
  v.partial(v.object({ data: CampaignSchema, success: v.boolean() })),
  v.metadata({ ref: 'CampaignResponse' }),
)

export type CampaignResponse = v.InferOutput<typeof CampaignResponseSchema>

export const PaginatedResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PaginatedResponse' }),
)

export type PaginatedResponse = v.InferOutput<typeof PaginatedResponseSchema>

export const CampaignsResponseSchema = v.pipe(
  v.intersect([PaginatedResponseSchema, v.partial(v.object({ data: v.array(CampaignSchema) }))]),
  v.metadata({ ref: 'CampaignsResponse' }),
)

export type CampaignsResponse = v.InferOutput<typeof CampaignsResponseSchema>

export const ContactIdentifiersSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ContactIdentifiers' }),
)

export type ContactIdentifiers = v.InferOutput<typeof ContactIdentifiersSchema>

export const TagSchema = v.pipe(
  v.partial(v.object({ tag: v.string(), visible: v.boolean() })),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const ContactRequestSchema = v.pipe(
  v.intersect([
    ContactIdentifiersSchema,
    v.partial(v.object({ attributes: v.object({}), tags: v.array(TagSchema) })),
  ]),
  v.metadata({ ref: 'ContactRequest' }),
)

export type ContactRequest = v.InferOutput<typeof ContactRequestSchema>

export const UpdatedSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Updated' }),
)

export type Updated = v.InferOutput<typeof UpdatedSchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['CONT-010'] })),
      description: v.pipe(
        v.string(),
        v.metadata({ examples: ['Contact has requested no further communication'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ContactSchema = v.pipe(
  v.intersect([
    ContactRequestSchema,
    v.partial(
      v.object({
        created: UpdatedSchema,
        error: ErrorSchema,
        updated: UpdatedSchema,
        valid: v.boolean(),
      }),
    ),
  ]),
  v.metadata({ ref: 'Contact' }),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const ContactResponseSchema = v.pipe(
  v.object({ data: v.optional(ContactSchema), success: v.optional(v.boolean(), true) }),
  v.metadata({ ref: 'ContactResponse' }),
)

export type ContactResponse = v.InferOutput<typeof ContactResponseSchema>

export const ContactUploadResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ContactUploadResponse' }),
)

export type ContactUploadResponse = v.InferOutput<typeof ContactUploadResponseSchema>

export const ContactsResponseSchema = v.pipe(
  v.intersect([PaginatedResponseSchema, v.partial(v.object({ data: v.array(ContactSchema) }))]),
  v.metadata({ ref: 'ContactsResponse' }),
)

export type ContactsResponse = v.InferOutput<typeof ContactsResponseSchema>

export const MessageSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const PhoneNumberSchema = v.pipe(
  v.partial(v.object({ active: v.boolean(), country: v.string(), number: v.string() })),
  v.metadata({ ref: 'PhoneNumber' }),
)

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const ConversationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Conversation' }),
)

export type Conversation = v.InferOutput<typeof ConversationSchema>

export const ConversationResponseSchema = v.pipe(
  v.partial(v.object({ data: ConversationSchema, success: v.boolean() })),
  v.metadata({ ref: 'ConversationResponse' }),
)

export type ConversationResponse = v.InferOutput<typeof ConversationResponseSchema>

export const ConversationsResponseSchema = v.pipe(
  v.intersect([
    PaginatedResponseSchema,
    v.partial(v.object({ data: v.array(ConversationSchema) })),
  ]),
  v.metadata({ ref: 'ConversationsResponse' }),
)

export type ConversationsResponse = v.InferOutput<typeof ConversationsResponseSchema>

export const ErrorResponseSchema = v.pipe(
  v.object({
    error: v.optional(
      v.partial(
        v.object({
          code: v.pipe(v.string(), v.metadata({ examples: ['CONV-001'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Invalid conversation id'] })),
        }),
      ),
    ),
    success: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [false] })),
  }),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const MessageEventPayloadSchema = v.pipe(
  v.partial(
    v.object({
      contact: ContactIdentifiersSchema,
      error: v.string(),
      message: v.string(),
      status: v.string(),
    }),
  ),
  v.metadata({ ref: 'MessageEventPayload' }),
)

export type MessageEventPayload = v.InferOutput<typeof MessageEventPayloadSchema>

export const EventSchema = v.pipe(
  v.partial(
    v.object({
      accountId: AccountIdSchema,
      data: v.union([AccountEventPayloadSchema, MessageEventPayloadSchema]),
      eventId: v.string(),
      type: EventTypeSchema,
    }),
  ),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const MessageResponseSchema = v.pipe(
  v.partial(v.object({ data: MessageSchema, success: v.boolean() })),
  v.metadata({ ref: 'MessageResponse' }),
)

export type MessageResponse = v.InferOutput<typeof MessageResponseSchema>

export const MessagesResponseSchema = v.pipe(
  v.intersect([PaginatedResponseSchema, v.partial(v.object({ data: v.array(MessageSchema) }))]),
  v.metadata({ ref: 'MessagesResponse' }),
)

export type MessagesResponse = v.InferOutput<typeof MessagesResponseSchema>

export const SendMessagesRequestSchema = v.pipe(
  v.partial(
    v.object({
      contacts: v.array(ContactRequestSchema),
      conversationStrategy: v.string(),
      conversations: v.pipe(
        v.array(v.string()),
        v.description('List of conversation ids to send messages to'),
      ),
      filters: v.partial(
        v.object({ attributes: v.array(v.object({})), tags: v.array(v.string()) }),
      ),
      media: v.pipe(
        v.array(v.partial(v.object({ url: v.string() }))),
        v.description('List of media objects to attach to message'),
      ),
      phoneNumberFilter: v.partial(v.object({ group: v.partial(v.object({ id: v.string() })) })),
      template: v.string(),
      type: v.picklist(['SMS', 'MMS']),
    }),
  ),
  v.metadata({ ref: 'SendMessagesRequest' }),
)

export type SendMessagesRequest = v.InferOutput<typeof SendMessagesRequestSchema>

export const SendMessagesResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SendMessagesResponse' }),
)

export type SendMessagesResponse = v.InferOutput<typeof SendMessagesResponseSchema>

export const ShareFileResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ShareFileResponse' }),
)

export type ShareFileResponse = v.InferOutput<typeof ShareFileResponseSchema>

export const TemplateRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      template: v.pipe(
        v.string(),
        v.metadata({ examples: ['Hi {{{firstName}}}. Grab 20% off today only at ABC Shoes'] }),
      ),
      type: v.pipe(v.picklist(['SMS', 'Web']), v.metadata({ examples: ['SMS'] })),
    }),
  ),
  v.metadata({ ref: 'TemplateRequest' }),
)

export type TemplateRequest = v.InferOutput<typeof TemplateRequestSchema>

export const TemplateSchema = v.pipe(
  v.intersect([TemplateRequestSchema, v.partial(v.object({ id: v.string() }))]),
  v.metadata({ ref: 'Template' }),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const TemplateResponseSchema = v.pipe(
  v.partial(v.object({ data: TemplateSchema, success: v.boolean() })),
  v.metadata({ ref: 'TemplateResponse' }),
)

export type TemplateResponse = v.InferOutput<typeof TemplateResponseSchema>

export const TemplatesResponseSchema = v.pipe(
  v.intersect([PaginatedResponseSchema, v.partial(v.object({ data: v.array(TemplateSchema) }))]),
  v.metadata({ ref: 'TemplatesResponse' }),
)

export type TemplatesResponse = v.InferOutput<typeof TemplatesResponseSchema>

export const TokenRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TokenRequest' }),
)

export type TokenRequest = v.InferOutput<typeof TokenRequestSchema>

export const TokenResponseSchema = v.pipe(
  v.partial(v.object({ access_token: v.string(), token_type: v.string() })),
  v.metadata({ ref: 'TokenResponse' }),
)

export type TokenResponse = v.InferOutput<typeof TokenResponseSchema>

export const WebhookSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Webhook' }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const WebhookResponseSchema = v.pipe(
  v.partial(v.object({ data: WebhookSchema, success: v.boolean() })),
  v.metadata({ ref: 'WebhookResponse' }),
)

export type WebhookResponse = v.InferOutput<typeof WebhookResponseSchema>

export const WebhooksResponseSchema = v.pipe(
  v.intersect([PaginatedResponseSchema, v.partial(v.object({ data: v.array(WebhookSchema) }))]),
  v.metadata({ ref: 'WebhooksResponse' }),
)

export type WebhooksResponse = v.InferOutput<typeof WebhooksResponseSchema>

export const AccountIdParamsSchema = resolver(v.string())
export const ContactIdFilterParamsSchema = resolver(v.string())
export const ConversationIdFilterParamsSchema = resolver(v.string())
export const EmailParamsSchema = resolver(v.string())
export const EmailFilterParamsSchema = resolver(v.string())
export const FirstNameParamsSchema = resolver(v.string())
export const FirstNameFilterParamsSchema = resolver(v.string())
export const LastNameParamsSchema = resolver(v.string())
export const LastNameFilterParamsSchema = resolver(v.string())
export const LimitParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
    v.minValue(1n),
    v.maxValue(100n),
  ),
)
export const MobileParamsSchema = resolver(v.string())
export const MobileFilterParamsSchema = resolver(v.string())
export const NameFilterParamsSchema = resolver(v.string())
export const OffsetParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
    v.minValue(0n),
  ),
)
export const TagsParamsSchema = resolver(v.string())
export const TagsFilterParamsSchema = resolver(v.string())

export const SakariAuthSecurityScheme = {
  flows: {
    clientCredentials: { scopes: { 'messages:send': 'Send messages' }, tokenUrl: '/oauth2/token' },
  },
  type: 'oauth2',
}

export const ContactRequestBody = {
  content: { 'application/json': { schema: resolver(ContactRequestSchema) } },
  description: 'Pet object that needs to be added to the store',
  required: true,
}
export const ContactsRequestBody = {
  content: { 'application/json': { schema: resolver(v.array(ContactRequestSchema)) } },
  description: 'List of contacts',
  required: true,
}
