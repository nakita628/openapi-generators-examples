import { type } from 'arktype'

export const AccountIdSchema = type('string')

export type AccountIdSchema = typeof AccountIdSchema.infer

export const EventTypeSchema = type("'account' | 'messageStatus' | 'messageIncoming'")

export type EventTypeSchema = typeof EventTypeSchema.infer

export const AccountEventSchema = type({ 'accountId?': AccountIdSchema, 'type?': EventTypeSchema })

export type AccountEventSchema = typeof AccountEventSchema.infer

export const AccountEventPayloadSchema = type({ 'balance?': 'number' })

export type AccountEventPayloadSchema = typeof AccountEventPayloadSchema.infer

export const AttributeFilterSchema = type({
  'comparator?': "'=' | '<' | '<=' | '>' | '>=' | '!='",
  'name?': 'string',
  'value?': 'string',
})

export type AttributeFilterSchema = typeof AttributeFilterSchema.infer

export const CampaignSchema = type({ 'id?': 'string' })

export type CampaignSchema = typeof CampaignSchema.infer

export const CampaignRequestSchema = type({
  'filters?': type({ 'attributes?': 'string[]', 'contacts?': 'string[]', 'tags?': 'string[]' }),
  'template?': 'string',
  'trigger?': type({
    'code?': type("'M' | 'S' | 'FU'").describe(
      'Campaign type specifies how it sources contacts and what event triggers its execution  Sort order\n  * `M` - Manual\n  * `S` - Scheduled\n  * `FU` - File Upload\n',
    ),
  }),
})

export type CampaignRequestSchema = typeof CampaignRequestSchema.infer

export const CampaignResponseSchema = type({ 'data?': CampaignSchema, 'success?': 'boolean' })

export type CampaignResponseSchema = typeof CampaignResponseSchema.infer

export const PaginatedResponseSchema = type({
  'error?': type({ 'code?': 'string', 'message?': 'string' }),
  'pagination?': type({
    'limit?': 'number.integer',
    'offset?': 'number.integer',
    'totalCount?': 'number.integer',
  }),
  'success?': 'boolean',
})

export type PaginatedResponseSchema = typeof PaginatedResponseSchema.infer

export const CampaignsResponseSchema = type(PaginatedResponseSchema).and(
  type({ 'data?': type(CampaignSchema).array() }),
)

export type CampaignsResponseSchema = typeof CampaignsResponseSchema.infer

export const ContactIdentifiersSchema = type({
  'email?': 'string',
  'firstName?': 'string',
  'id?': 'string',
  'lastName?': 'string',
  'mobile?': type({ 'country?': 'string', 'number?': 'string' }),
})

export type ContactIdentifiersSchema = typeof ContactIdentifiersSchema.infer

export const TagSchema = type({ 'tag?': 'string', 'visible?': 'boolean' })

export type TagSchema = typeof TagSchema.infer

export const ContactRequestSchema = type(ContactIdentifiersSchema).and(
  type({ 'attributes?': type({}), 'tags?': type(TagSchema).array() }),
)

export type ContactRequestSchema = typeof ContactRequestSchema.infer

export const UpdatedSchema = type({
  'at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'by?': type({ 'firstName?': 'string', 'id?': 'string', 'lastName?': 'string' }),
})

export type UpdatedSchema = typeof UpdatedSchema.infer

export const ErrorSchema = type({ 'code?': 'string', 'description?': 'string' })

export type ErrorSchema = typeof ErrorSchema.infer

export const ContactSchema = type(ContactRequestSchema).and(
  type({
    'created?': UpdatedSchema,
    'error?': ErrorSchema,
    'updated?': UpdatedSchema,
    'valid?': 'boolean',
  }),
)

export type ContactSchema = typeof ContactSchema.infer

export const ContactResponseSchema = type({ 'data?': ContactSchema, 'success?': 'boolean' })

export type ContactResponseSchema = typeof ContactResponseSchema.infer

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
})

export type ContactUploadResponseSchema = typeof ContactUploadResponseSchema.infer

export const ContactsResponseSchema = type(PaginatedResponseSchema).and(
  type({ 'data?': type(ContactSchema).array() }),
)

export type ContactsResponseSchema = typeof ContactsResponseSchema.infer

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
})

export type MessageSchema = typeof MessageSchema.infer

export const PhoneNumberSchema = type({
  'active?': 'boolean',
  'country?': 'string',
  'number?': 'string',
})

export type PhoneNumberSchema = typeof PhoneNumberSchema.infer

export const ConversationSchema = type({
  'closed?': 'boolean',
  'contact?': ContactIdentifiersSchema,
  'created?': UpdatedSchema,
  'id?': 'string',
  'lastMessage?': MessageSchema,
  'phoneNumber?': PhoneNumberSchema,
  'unread?': 'string[]',
  'updated?': UpdatedSchema,
})

export type ConversationSchema = typeof ConversationSchema.infer

export const ConversationResponseSchema = type({
  'data?': ConversationSchema,
  'success?': 'boolean',
})

export type ConversationResponseSchema = typeof ConversationResponseSchema.infer

export const ConversationsResponseSchema = type(PaginatedResponseSchema).and(
  type({ 'data?': type(ConversationSchema).array() }),
)

export type ConversationsResponseSchema = typeof ConversationsResponseSchema.infer

export const ErrorResponseSchema = type({
  'error?': type({ 'code?': 'string', 'message?': 'string' }),
  'success?': 'boolean',
})

export type ErrorResponseSchema = typeof ErrorResponseSchema.infer

export const MessageEventPayloadSchema = type({
  'contact?': ContactIdentifiersSchema,
  'error?': 'string',
  'message?': 'string',
  'status?': 'string',
})

export type MessageEventPayloadSchema = typeof MessageEventPayloadSchema.infer

export const EventSchema = type({
  'accountId?': AccountIdSchema,
  'data?': type(AccountEventPayloadSchema).or(MessageEventPayloadSchema),
  'eventId?': 'string',
  'type?': EventTypeSchema,
})

export type EventSchema = typeof EventSchema.infer

export const MessageResponseSchema = type({ 'data?': MessageSchema, 'success?': 'boolean' })

export type MessageResponseSchema = typeof MessageResponseSchema.infer

export const MessagesResponseSchema = type(PaginatedResponseSchema).and(
  type({ 'data?': type(MessageSchema).array() }),
)

export type MessagesResponseSchema = typeof MessagesResponseSchema.infer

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
})

export type SendMessagesRequestSchema = typeof SendMessagesRequestSchema.infer

export const SendMessagesResponseSchema = type({
  'data?': type({
    'estimatedPrice?': 'number',
    'invalid?': type(ContactSchema).array(),
    'jobId?': 'string',
    'messages?': type(MessageSchema).array(),
    'requested?': 'number.integer',
    'valid?': 'number.integer',
  }),
})

export type SendMessagesResponseSchema = typeof SendMessagesResponseSchema.infer

export const ShareFileResponseSchema = type({
  'data?': type({
    'expires?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'link?': 'string',
  }),
  'success?': 'boolean',
})

export type ShareFileResponseSchema = typeof ShareFileResponseSchema.infer

export const TemplateRequestSchema = type({
  'name?': 'string',
  'template?': 'string',
  'type?': "'SMS' | 'Web'",
})

export type TemplateRequestSchema = typeof TemplateRequestSchema.infer

export const TemplateSchema = type(TemplateRequestSchema).and(type({ 'id?': 'string' }))

export type TemplateSchema = typeof TemplateSchema.infer

export const TemplateResponseSchema = type({ 'data?': TemplateSchema, 'success?': 'boolean' })

export type TemplateResponseSchema = typeof TemplateResponseSchema.infer

export const TemplatesResponseSchema = type(PaginatedResponseSchema).and(
  type({ 'data?': type(TemplateSchema).array() }),
)

export type TemplatesResponseSchema = typeof TemplatesResponseSchema.infer

export const TokenRequestSchema = type({
  'client_id?': 'string',
  'client_secret?': 'string',
  'grant_type?': 'string',
})

export type TokenRequestSchema = typeof TokenRequestSchema.infer

export const TokenResponseSchema = type({ 'access_token?': 'string', 'token_type?': 'string' })

export type TokenResponseSchema = typeof TokenResponseSchema.infer

export const WebhookSchema = type({
  'eventTypes?': type(
    "'message-received' | 'message-status' | 'message-sent' | 'conversation-closed' | 'contact-created' | 'contact-updated' | 'contact-removed'",
  ).array(),
  'url?': 'string',
})

export type WebhookSchema = typeof WebhookSchema.infer

export const WebhookResponseSchema = type({ 'data?': WebhookSchema, 'success?': 'boolean' })

export type WebhookResponseSchema = typeof WebhookResponseSchema.infer

export const WebhooksResponseSchema = type(PaginatedResponseSchema).and(
  type({ 'data?': type(WebhookSchema).array() }),
)

export type WebhooksResponseSchema = typeof WebhooksResponseSchema.infer
