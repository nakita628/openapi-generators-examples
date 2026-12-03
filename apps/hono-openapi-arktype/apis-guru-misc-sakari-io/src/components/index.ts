import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AccountIdSchema = type('string').configure({ ref: 'AccountId' })

export type AccountId = typeof AccountIdSchema.infer

export const EventTypeSchema = type("'account' | 'messageStatus' | 'messageIncoming'").configure({
  ref: 'EventType',
})

export type EventType = typeof EventTypeSchema.infer

export const AccountEventSchema = type({
  'accountId?': AccountIdSchema,
  'type?': EventTypeSchema,
}).configure({ ref: 'AccountEvent' })

export type AccountEvent = typeof AccountEventSchema.infer

export const AccountEventPayloadSchema = type({ 'balance?': 'number' }).configure({
  ref: 'AccountEventPayload',
})

export type AccountEventPayload = typeof AccountEventPayloadSchema.infer

export const AttributeFilterSchema = type({
  'comparator?': "'=' | '<' | '<=' | '>' | '>=' | '!='",
  'name?': 'string',
  'value?': 'string',
}).configure({ ref: 'AttributeFilter' })

export type AttributeFilter = typeof AttributeFilterSchema.infer

export const CampaignSchema = type({ 'id?': 'string' }).configure({ ref: 'Campaign' })

export type Campaign = typeof CampaignSchema.infer

export const CampaignRequestSchema = type({
  'filters?': type({ 'attributes?': 'string[]', 'contacts?': 'string[]', 'tags?': 'string[]' }),
  'template?': 'string',
  'trigger?': type({
    'code?': type("'M' | 'S' | 'FU'").describe(
      'Campaign type specifies how it sources contacts and what event triggers its execution  Sort order\n  * `M` - Manual\n  * `S` - Scheduled\n  * `FU` - File Upload\n',
    ),
  }),
}).configure({ ref: 'CampaignRequest' })

export type CampaignRequest = typeof CampaignRequestSchema.infer

export const CampaignResponseSchema = type({
  'data?': CampaignSchema,
  'success?': 'boolean',
}).configure({ ref: 'CampaignResponse' })

export type CampaignResponse = typeof CampaignResponseSchema.infer

export const PaginatedResponseSchema = type({
  'error?': type({ 'code?': 'string', 'message?': 'string' }),
  'pagination?': type({
    'limit?': 'number.integer',
    'offset?': 'number.integer',
    'totalCount?': 'number.integer',
  }),
  'success?': 'boolean',
}).configure({ ref: 'PaginatedResponse' })

export type PaginatedResponse = typeof PaginatedResponseSchema.infer

export const CampaignsResponseSchema = type(PaginatedResponseSchema)
  .and(type({ 'data?': type(CampaignSchema).array() }))
  .configure({ ref: 'CampaignsResponse' })

export type CampaignsResponse = typeof CampaignsResponseSchema.infer

export const ContactIdentifiersSchema = type({
  'email?': 'string',
  'firstName?': 'string',
  'id?': 'string',
  'lastName?': 'string',
  'mobile?': type({ 'country?': 'string', 'number?': 'string' }),
}).configure({ ref: 'ContactIdentifiers' })

export type ContactIdentifiers = typeof ContactIdentifiersSchema.infer

export const TagSchema = type({ 'tag?': 'string', 'visible?': 'boolean' }).configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const ContactRequestSchema = type(ContactIdentifiersSchema)
  .and(type({ 'attributes?': type({}), 'tags?': type(TagSchema).array() }))
  .configure({ ref: 'ContactRequest' })

export type ContactRequest = typeof ContactRequestSchema.infer

export const UpdatedSchema = type({
  'at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'by?': type({ 'firstName?': 'string', 'id?': 'string', 'lastName?': 'string' }),
}).configure({ ref: 'Updated' })

export type Updated = typeof UpdatedSchema.infer

export const ErrorSchema = type({ 'code?': 'string', 'description?': 'string' }).configure({
  ref: 'Error',
})

export type Error = typeof ErrorSchema.infer

export const ContactSchema = type(ContactRequestSchema)
  .and(
    type({
      'created?': UpdatedSchema,
      'error?': ErrorSchema,
      'updated?': UpdatedSchema,
      'valid?': 'boolean',
    }),
  )
  .configure({ ref: 'Contact' })

export type Contact = typeof ContactSchema.infer

export const ContactResponseSchema = type({
  'data?': ContactSchema,
  'success?': 'boolean',
}).configure({ ref: 'ContactResponse' })

export type ContactResponse = typeof ContactResponseSchema.infer

export const ContactUploadResponseSchema = type({
  'data?': type({
    'contacts?': type(ContactSchema).array().describe('Uploaded contacts'),
    'errors?': type(ContactSchema).array().describe('Contacts that failed validation'),
    'inserted?': 'number.integer',
    'submitted?': 'number.integer',
    'success?': 'number.integer',
    'updated?': 'number.integer',
  }),
  'success?': 'boolean',
}).configure({ ref: 'ContactUploadResponse' })

export type ContactUploadResponse = typeof ContactUploadResponseSchema.infer

export const ContactsResponseSchema = type(PaginatedResponseSchema)
  .and(type({ 'data?': type(ContactSchema).array() }))
  .configure({ ref: 'ContactsResponse' })

export type ContactsResponse = typeof ContactsResponseSchema.infer

export const MessageSchema = type({
  'contact?': ContactIdentifiersSchema,
  'conversation?': type({ 'id?': 'string' }),
  'created?': UpdatedSchema,
  'error?': ErrorSchema,
  'id?': 'string',
  'media?': type(type({ 'filename?': 'string', 'type?': 'string', 'url?': 'string' }))
    .array()
    .describe('List of media objects attached to message'),
  'message?': 'string',
  'outgoing?': 'boolean',
  'phoneNumber?': 'string',
  'price?': 'number',
  'read?': 'boolean',
  'segments?': 'number',
  'status?': 'string',
  'template?': 'string',
  'updated?': UpdatedSchema,
}).configure({ ref: 'Message' })

export type Message = typeof MessageSchema.infer

export const PhoneNumberSchema = type({
  'active?': 'boolean',
  'country?': 'string',
  'number?': 'string',
}).configure({ ref: 'PhoneNumber' })

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const ConversationSchema = type({
  'closed?': 'boolean',
  'contact?': ContactIdentifiersSchema,
  'created?': UpdatedSchema,
  'id?': 'string',
  'lastMessage?': MessageSchema,
  'phoneNumber?': PhoneNumberSchema,
  'unread?': 'string[]',
  'updated?': UpdatedSchema,
}).configure({ ref: 'Conversation' })

export type Conversation = typeof ConversationSchema.infer

export const ConversationResponseSchema = type({
  'data?': ConversationSchema,
  'success?': 'boolean',
}).configure({ ref: 'ConversationResponse' })

export type ConversationResponse = typeof ConversationResponseSchema.infer

export const ConversationsResponseSchema = type(PaginatedResponseSchema)
  .and(type({ 'data?': type(ConversationSchema).array() }))
  .configure({ ref: 'ConversationsResponse' })

export type ConversationsResponse = typeof ConversationsResponseSchema.infer

export const ErrorResponseSchema = type({
  'error?': type({ 'code?': 'string', 'message?': 'string' }),
  'success?': 'boolean',
}).configure({ ref: 'ErrorResponse' })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const MessageEventPayloadSchema = type({
  'contact?': ContactIdentifiersSchema,
  'error?': 'string',
  'message?': 'string',
  'status?': 'string',
}).configure({ ref: 'MessageEventPayload' })

export type MessageEventPayload = typeof MessageEventPayloadSchema.infer

export const EventSchema = type({
  'accountId?': AccountIdSchema,
  'data?': type(AccountEventPayloadSchema).or(MessageEventPayloadSchema),
  'eventId?': 'string',
  'type?': EventTypeSchema,
}).configure({ ref: 'Event' })

export type Event = typeof EventSchema.infer

export const MessageResponseSchema = type({
  'data?': MessageSchema,
  'success?': 'boolean',
}).configure({ ref: 'MessageResponse' })

export type MessageResponse = typeof MessageResponseSchema.infer

export const MessagesResponseSchema = type(PaginatedResponseSchema)
  .and(type({ 'data?': type(MessageSchema).array() }))
  .configure({ ref: 'MessagesResponse' })

export type MessagesResponse = typeof MessagesResponseSchema.infer

export const SendMessagesRequestSchema = type({
  'contacts?': type(ContactRequestSchema).array(),
  'conversationStrategy?': 'string',
  'conversations?': type('string[]').describe('List of conversation ids to send messages to'),
  'filters?': type({ 'attributes?': type(type({})).array(), 'tags?': 'string[]' }),
  'media?': type(type({ 'url?': 'string' }))
    .array()
    .describe('List of media objects to attach to message'),
  'phoneNumberFilter?': type({ 'group?': type({ 'id?': 'string' }) }),
  'template?': 'string',
  'type?': "'SMS' | 'MMS'",
}).configure({ ref: 'SendMessagesRequest' })

export type SendMessagesRequest = typeof SendMessagesRequestSchema.infer

export const SendMessagesResponseSchema = type({
  'data?': type({
    'estimatedPrice?': 'number',
    'invalid?': type(ContactSchema).array(),
    'jobId?': 'string',
    'messages?': type(MessageSchema).array(),
    'requested?': 'number.integer',
    'valid?': 'number.integer',
  }),
}).configure({ ref: 'SendMessagesResponse' })

export type SendMessagesResponse = typeof SendMessagesResponseSchema.infer

export const ShareFileResponseSchema = type({
  'data?': type({
    'expires?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'link?': 'string',
  }),
  'success?': 'boolean',
}).configure({ ref: 'ShareFileResponse' })

export type ShareFileResponse = typeof ShareFileResponseSchema.infer

export const TemplateRequestSchema = type({
  'name?': 'string',
  'template?': 'string',
  'type?': "'SMS' | 'Web'",
}).configure({ ref: 'TemplateRequest' })

export type TemplateRequest = typeof TemplateRequestSchema.infer

export const TemplateSchema = type(TemplateRequestSchema)
  .and(type({ 'id?': 'string' }))
  .configure({ ref: 'Template' })

export type Template = typeof TemplateSchema.infer

export const TemplateResponseSchema = type({
  'data?': TemplateSchema,
  'success?': 'boolean',
}).configure({ ref: 'TemplateResponse' })

export type TemplateResponse = typeof TemplateResponseSchema.infer

export const TemplatesResponseSchema = type(PaginatedResponseSchema)
  .and(type({ 'data?': type(TemplateSchema).array() }))
  .configure({ ref: 'TemplatesResponse' })

export type TemplatesResponse = typeof TemplatesResponseSchema.infer

export const TokenRequestSchema = type({
  'client_id?': 'string',
  'client_secret?': 'string',
  'grant_type?': 'string',
}).configure({ ref: 'TokenRequest' })

export type TokenRequest = typeof TokenRequestSchema.infer

export const TokenResponseSchema = type({
  'access_token?': 'string',
  'token_type?': 'string',
}).configure({ ref: 'TokenResponse' })

export type TokenResponse = typeof TokenResponseSchema.infer

export const WebhookSchema = type({
  'eventTypes?': type(
    "'message-received' | 'message-status' | 'message-sent' | 'conversation-closed' | 'contact-created' | 'contact-updated' | 'contact-removed'",
  ).array(),
  'url?': 'string',
}).configure({ ref: 'Webhook' })

export type Webhook = typeof WebhookSchema.infer

export const WebhookResponseSchema = type({
  'data?': WebhookSchema,
  'success?': 'boolean',
}).configure({ ref: 'WebhookResponse' })

export type WebhookResponse = typeof WebhookResponseSchema.infer

export const WebhooksResponseSchema = type(PaginatedResponseSchema)
  .and(type({ 'data?': type(WebhookSchema).array() }))
  .configure({ ref: 'WebhooksResponse' })

export type WebhooksResponse = typeof WebhooksResponseSchema.infer

export const AccountIdParamsSchema = resolver(type('string'))
export const ContactIdFilterParamsSchema = resolver(type('string'))
export const ConversationIdFilterParamsSchema = resolver(type('string'))
export const EmailParamsSchema = resolver(type('string'))
export const EmailFilterParamsSchema = resolver(type('string'))
export const FirstNameParamsSchema = resolver(type('string'))
export const FirstNameFilterParamsSchema = resolver(type('string'))
export const LastNameParamsSchema = resolver(type('string'))
export const LastNameFilterParamsSchema = resolver(type('string'))
export const LimitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
)
export const MobileParamsSchema = resolver(type('string'))
export const MobileFilterParamsSchema = resolver(type('string'))
export const NameFilterParamsSchema = resolver(type('string'))
export const OffsetParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
)
export const TagsParamsSchema = resolver(type('string'))
export const TagsFilterParamsSchema = resolver(type('string'))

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
  content: { 'application/json': { schema: resolver(type(ContactRequestSchema).array()) } },
  description: 'List of contacts',
  required: true,
}
