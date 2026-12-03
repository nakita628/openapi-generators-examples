import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccountIdSchema = type('string')

export type AccountId = typeof AccountIdSchema.infer

export const EventTypeSchema = type("'account' | 'messageStatus' | 'messageIncoming'")

export type EventType = typeof EventTypeSchema.infer

export const AccountEventSchema = type({ 'accountId?': AccountIdSchema, 'type?': EventTypeSchema })

export type AccountEvent = typeof AccountEventSchema.infer

export const AccountEventPayloadSchema = type({ 'balance?': 'number' })

export type AccountEventPayload = typeof AccountEventPayloadSchema.infer

export const AttributeFilterSchema = type({
  'comparator?': "'=' | '<' | '<=' | '>' | '>=' | '!='",
  'name?': 'string',
  'value?': 'string',
})

export type AttributeFilter = typeof AttributeFilterSchema.infer

export const CampaignSchema = type({ 'id?': 'string' })

export type Campaign = typeof CampaignSchema.infer

export const CampaignRequestSchema = type({
  'filters?': type({ 'attributes?': 'string[]', 'contacts?': 'string[]', 'tags?': 'string[]' }),
  'template?': 'string',
  'trigger?': type({
    'code?': type("'M' | 'S' | 'FU'").describe(
      'Campaign type specifies how it sources contacts and what event triggers its execution  Sort order\n  * `M` - Manual\n  * `S` - Scheduled\n  * `FU` - File Upload\n',
    ),
  }),
})

export type CampaignRequest = typeof CampaignRequestSchema.infer

export const CampaignResponseSchema = type({ 'data?': CampaignSchema, 'success?': 'boolean' })

export type CampaignResponse = typeof CampaignResponseSchema.infer

export const PaginatedResponseSchema = type({
  'error?': type({ 'code?': 'string', 'message?': 'string' }),
  'pagination?': type({
    'limit?': 'number.integer',
    'offset?': 'number.integer',
    'totalCount?': 'number.integer',
  }),
  'success?': 'boolean',
})

export type PaginatedResponse = typeof PaginatedResponseSchema.infer

export const CampaignsResponseSchema = type(PaginatedResponseSchema).and(
  type({ 'data?': type(CampaignSchema).array() }),
)

export type CampaignsResponse = typeof CampaignsResponseSchema.infer

export const ContactIdentifiersSchema = type({
  'email?': 'string',
  'firstName?': 'string',
  'id?': 'string',
  'lastName?': 'string',
  'mobile?': type({ 'country?': 'string', 'number?': 'string' }),
})

export type ContactIdentifiers = typeof ContactIdentifiersSchema.infer

export const TagSchema = type({ 'tag?': 'string', 'visible?': 'boolean' })

export type Tag = typeof TagSchema.infer

export const ContactRequestSchema = type(ContactIdentifiersSchema).and(
  type({ 'attributes?': type({}), 'tags?': type(TagSchema).array() }),
)

export type ContactRequest = typeof ContactRequestSchema.infer

export const UpdatedSchema = type({
  'at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'by?': type({ 'firstName?': 'string', 'id?': 'string', 'lastName?': 'string' }),
})

export type Updated = typeof UpdatedSchema.infer

export const ErrorSchema = type({ 'code?': 'string', 'description?': 'string' })

export type Error = typeof ErrorSchema.infer

export const ContactSchema = type(ContactRequestSchema).and(
  type({
    'created?': UpdatedSchema,
    'error?': ErrorSchema,
    'updated?': UpdatedSchema,
    'valid?': 'boolean',
  }),
)

export type Contact = typeof ContactSchema.infer

export const ContactResponseSchema = type({ 'data?': ContactSchema, 'success?': 'boolean' })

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
})

export type ContactUploadResponse = typeof ContactUploadResponseSchema.infer

export const ContactsResponseSchema = type(PaginatedResponseSchema).and(
  type({ 'data?': type(ContactSchema).array() }),
)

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
})

export type Message = typeof MessageSchema.infer

export const PhoneNumberSchema = type({
  'active?': 'boolean',
  'country?': 'string',
  'number?': 'string',
})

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
})

export type Conversation = typeof ConversationSchema.infer

export const ConversationResponseSchema = type({
  'data?': ConversationSchema,
  'success?': 'boolean',
})

export type ConversationResponse = typeof ConversationResponseSchema.infer

export const ConversationsResponseSchema = type(PaginatedResponseSchema).and(
  type({ 'data?': type(ConversationSchema).array() }),
)

export type ConversationsResponse = typeof ConversationsResponseSchema.infer

export const ErrorResponseSchema = type({
  'error?': type({ 'code?': 'string', 'message?': 'string' }),
  'success?': 'boolean',
})

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const MessageEventPayloadSchema = type({
  'contact?': ContactIdentifiersSchema,
  'error?': 'string',
  'message?': 'string',
  'status?': 'string',
})

export type MessageEventPayload = typeof MessageEventPayloadSchema.infer

export const EventSchema = type({
  'accountId?': AccountIdSchema,
  'data?': type(AccountEventPayloadSchema).or(MessageEventPayloadSchema),
  'eventId?': 'string',
  'type?': EventTypeSchema,
})

export type Event = typeof EventSchema.infer

export const MessageResponseSchema = type({ 'data?': MessageSchema, 'success?': 'boolean' })

export type MessageResponse = typeof MessageResponseSchema.infer

export const MessagesResponseSchema = type(PaginatedResponseSchema).and(
  type({ 'data?': type(MessageSchema).array() }),
)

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
})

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
})

export type SendMessagesResponse = typeof SendMessagesResponseSchema.infer

export const ShareFileResponseSchema = type({
  'data?': type({
    'expires?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'link?': 'string',
  }),
  'success?': 'boolean',
})

export type ShareFileResponse = typeof ShareFileResponseSchema.infer

export const TemplateRequestSchema = type({
  'name?': 'string',
  'template?': 'string',
  'type?': "'SMS' | 'Web'",
})

export type TemplateRequest = typeof TemplateRequestSchema.infer

export const TemplateSchema = type(TemplateRequestSchema).and(type({ 'id?': 'string' }))

export type Template = typeof TemplateSchema.infer

export const TemplateResponseSchema = type({ 'data?': TemplateSchema, 'success?': 'boolean' })

export type TemplateResponse = typeof TemplateResponseSchema.infer

export const TemplatesResponseSchema = type(PaginatedResponseSchema).and(
  type({ 'data?': type(TemplateSchema).array() }),
)

export type TemplatesResponse = typeof TemplatesResponseSchema.infer

export const TokenRequestSchema = type({
  'client_id?': 'string',
  'client_secret?': 'string',
  'grant_type?': 'string',
})

export type TokenRequest = typeof TokenRequestSchema.infer

export const TokenResponseSchema = type({ 'access_token?': 'string', 'token_type?': 'string' })

export type TokenResponse = typeof TokenResponseSchema.infer

export const WebhookSchema = type({
  'eventTypes?': type(
    "'message-received' | 'message-status' | 'message-sent' | 'conversation-closed' | 'contact-created' | 'contact-updated' | 'contact-removed'",
  ).array(),
  'url?': 'string',
})

export type Webhook = typeof WebhookSchema.infer

export const WebhookResponseSchema = type({ 'data?': WebhookSchema, 'success?': 'boolean' })

export type WebhookResponse = typeof WebhookResponseSchema.infer

export const WebhooksResponseSchema = type(PaginatedResponseSchema).and(
  type({ 'data?': type(WebhookSchema).array() }),
)

export type WebhooksResponse = typeof WebhooksResponseSchema.infer

export const AccountIdParamsSchema = type('string')
export const ContactIdFilterParamsSchema = type('string')
export const ConversationIdFilterParamsSchema = type('string')
export const EmailParamsSchema = type('string')
export const EmailFilterParamsSchema = type('string')
export const FirstNameParamsSchema = type('string')
export const FirstNameFilterParamsSchema = type('string')
export const LastNameParamsSchema = type('string')
export const LastNameFilterParamsSchema = type('string')
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
  .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
export const MobileParamsSchema = type('string')
export const MobileFilterParamsSchema = type('string')
export const NameFilterParamsSchema = type('string')
export const OffsetParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
export const TagsParamsSchema = type('string')
export const TagsFilterParamsSchema = type('string')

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
  content: { 'application/json': { schema: type(ContactRequestSchema).array() } },
  description: 'List of contacts',
  required: true,
}

export const postOauth2TokenHandler = defineHandler({
  json: { '~standard': TokenRequestSchema['~standard'] },
  response: { '~standard': TokenResponseSchema['~standard'] },
})

export const getV1AccountsAccountIdCampaignsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': CampaignsResponseSchema['~standard'] },
})

export const postV1AccountsAccountIdCampaignsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  json: { '~standard': CampaignRequestSchema['~standard'] },
  response: { '~standard': CampaignResponseSchema['~standard'] },
})

export const getV1AccountsAccountIdCampaignsCampaignIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', campaignId: 'string' })['~standard'] },
  response: { '~standard': CampaignResponseSchema['~standard'] },
})

export const putV1AccountsAccountIdCampaignsCampaignIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', campaignId: 'string' })['~standard'] },
  response: { '~standard': CampaignResponseSchema['~standard'] },
})

export const deleteV1AccountsAccountIdCampaignsCampaignIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', campaignId: 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getV1AccountsAccountIdContactsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'firstName?': 'string',
      'lastName?': 'string',
      'mobile?': 'string',
      'email?': 'string',
      'tags?': 'string',
    })['~standard'],
  },
  response: { '~standard': ContactsResponseSchema['~standard'] },
})

export const postV1AccountsAccountIdContactsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: { '~standard': type({ 'mergeStrategy?': "'append' | 'core' | 'remove'" })['~standard'] },
  json: { '~standard': ContactRequestSchema['~standard'] },
  response: {
    '~standard': type(ContactsResponseSchema).or(ContactUploadResponseSchema)['~standard'],
  },
})

export const getV1AccountsAccountIdContactsContactIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', contactId: 'string' })['~standard'] },
  response: { '~standard': ContactResponseSchema['~standard'] },
})

export const putV1AccountsAccountIdContactsContactIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', contactId: 'string' })['~standard'] },
  response: { '~standard': ContactResponseSchema['~standard'] },
})

export const deleteV1AccountsAccountIdContactsContactIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', contactId: 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getV1AccountsAccountIdConversationsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
    })['~standard'],
  },
  response: { '~standard': ConversationsResponseSchema['~standard'] },
})

export const getV1AccountsAccountIdConversationsConversationIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', conversationId: 'string' })['~standard'] },
  response: { '~standard': ConversationResponseSchema['~standard'] },
})

export const putV1AccountsAccountIdConversationsConversationIdCloseHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', conversationId: 'string' })['~standard'] },
  response: { '~standard': ConversationResponseSchema['~standard'] },
})

export const getV1AccountsAccountIdMessagesHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'contactId?': 'string',
      'conversationId?': 'string',
    })['~standard'],
  },
  response: { '~standard': MessagesResponseSchema['~standard'] },
})

export const postV1AccountsAccountIdMessagesHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  json: { '~standard': SendMessagesRequestSchema['~standard'] },
  response: { '~standard': SendMessagesResponseSchema['~standard'] },
})

export const getV1AccountsAccountIdMessagesMessageIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', messageId: 'string' })['~standard'] },
  response: { '~standard': MessageResponseSchema['~standard'] },
})

export const getV1AccountsAccountIdTemplatesHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': TemplatesResponseSchema['~standard'] },
})

export const postV1AccountsAccountIdTemplatesHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  json: { '~standard': TemplateRequestSchema['~standard'] },
  response: { '~standard': TemplatesResponseSchema['~standard'] },
})

export const getV1AccountsAccountIdTemplatesTemplateIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', templateId: 'string' })['~standard'] },
  response: { '~standard': TemplateResponseSchema['~standard'] },
})

export const putV1AccountsAccountIdTemplatesTemplateIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', templateId: 'string' })['~standard'] },
  response: { '~standard': TemplateResponseSchema['~standard'] },
})

export const deleteV1AccountsAccountIdTemplatesTemplateIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', templateId: 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getV1AccountsAccountIdWebhooksHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  response: { '~standard': WebhooksResponseSchema['~standard'] },
})

export const postV1AccountsAccountIdWebhooksHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'eventTypes?': type(
        "'contact-created' | 'contact-updated' | 'contact-removed' | 'message-received' | 'message-sent' | 'message-status' | 'conversation-started' | 'contact-opt-out' | 'contact-opt-in' | 'list-opt-out' | 'list-opt-in'",
      ).array(),
      'url?': 'string.url',
      callbackUrl: 'unknown',
    })['~standard'],
  },
  response: { '~standard': WebhookResponseSchema['~standard'] },
})

export const deleteV1AccountsAccountIdWebhooksUrlHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', url: 'string' })['~standard'] },
})

export const postV1ToolsSharefileHandler = defineHandler({
  form: { '~standard': type({ 'media?': 'File' })['~standard'] },
  response: { '~standard': ShareFileResponseSchema['~standard'] },
})
