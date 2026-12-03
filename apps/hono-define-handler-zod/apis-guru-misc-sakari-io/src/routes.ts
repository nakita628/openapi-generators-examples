import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountIdSchema = z.string()

export type AccountId = z.infer<typeof AccountIdSchema>

export const EventTypeSchema = z
  .enum(['account', 'messageStatus', 'messageIncoming'])
  .meta({ examples: ['message'] })

export type EventType = z.infer<typeof EventTypeSchema>

export const AccountEventSchema = z.object({
  accountId: AccountIdSchema.exactOptional(),
  type: EventTypeSchema.exactOptional(),
})

export type AccountEvent = z.infer<typeof AccountEventSchema>

export const AccountEventPayloadSchema = z.object({ balance: z.number().exactOptional() })

export type AccountEventPayload = z.infer<typeof AccountEventPayloadSchema>

export const AttributeFilterSchema = z.object({
  comparator: z.enum(['=', '<', '<=', '>', '>=', '!=']).exactOptional(),
  name: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type AttributeFilter = z.infer<typeof AttributeFilterSchema>

export const CampaignSchema = z.object({ id: z.string().exactOptional() })

export type Campaign = z.infer<typeof CampaignSchema>

export const CampaignRequestSchema = z.object({
  filters: z
    .object({
      attributes: z.array(z.string()).exactOptional(),
      contacts: z.array(z.string()).exactOptional(),
      tags: z.array(z.string()).exactOptional(),
    })
    .exactOptional(),
  template: z.string().exactOptional(),
  trigger: z
    .object({
      code: z
        .enum(['M', 'S', 'FU'])
        .meta({
          description:
            'Campaign type specifies how it sources contacts and what event triggers its execution  Sort order\n  * `M` - Manual\n  * `S` - Scheduled\n  * `FU` - File Upload\n',
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type CampaignRequest = z.infer<typeof CampaignRequestSchema>

export const CampaignResponseSchema = z.object({
  data: CampaignSchema.exactOptional(),
  success: z.boolean().exactOptional(),
})

export type CampaignResponse = z.infer<typeof CampaignResponseSchema>

export const PaginatedResponseSchema = z.object({
  error: z
    .object({ code: z.string().exactOptional(), message: z.string().exactOptional() })
    .exactOptional(),
  pagination: z
    .object({
      limit: z.int().exactOptional(),
      offset: z.int().exactOptional(),
      totalCount: z.int().exactOptional(),
    })
    .exactOptional(),
  success: z.boolean().exactOptional(),
})

export type PaginatedResponse = z.infer<typeof PaginatedResponseSchema>

export const CampaignsResponseSchema = z.intersection(
  PaginatedResponseSchema,
  z.object({ data: z.array(CampaignSchema).exactOptional() }),
)

export type CampaignsResponse = z.infer<typeof CampaignsResponseSchema>

export const ContactIdentifiersSchema = z.object({
  email: z
    .string()
    .meta({ examples: ['chris@sakari.io'] })
    .exactOptional(),
  firstName: z
    .string()
    .meta({ examples: ['Chris'] })
    .exactOptional(),
  id: z.string().exactOptional(),
  lastName: z
    .string()
    .meta({ examples: ['Bloggs'] })
    .exactOptional(),
  mobile: z
    .object({
      country: z.string().exactOptional(),
      number: z
        .string()
        .meta({ examples: ['123-456-7890'] })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ContactIdentifiers = z.infer<typeof ContactIdentifiersSchema>

export const TagSchema = z.object({
  tag: z.string().exactOptional(),
  visible: z.boolean().exactOptional(),
})

export type Tag = z.infer<typeof TagSchema>

export const ContactRequestSchema = z.intersection(
  ContactIdentifiersSchema,
  z.object({ attributes: z.object({}).exactOptional(), tags: z.array(TagSchema).exactOptional() }),
)

export type ContactRequest = z.infer<typeof ContactRequestSchema>

export const UpdatedSchema = z.object({
  at: z.iso.datetime({ offset: true }).exactOptional(),
  by: z
    .object({
      firstName: z
        .string()
        .meta({ examples: ['Joe'] })
        .exactOptional(),
      id: z.string().exactOptional(),
      lastName: z
        .string()
        .meta({ examples: ['Bloggs'] })
        .exactOptional(),
    })
    .exactOptional(),
})

export type Updated = z.infer<typeof UpdatedSchema>

export const ErrorSchema = z.object({
  code: z
    .string()
    .meta({ examples: ['CONT-010'] })
    .exactOptional(),
  description: z
    .string()
    .meta({ examples: ['Contact has requested no further communication'] })
    .exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const ContactSchema = z.intersection(
  ContactRequestSchema,
  z.object({
    created: UpdatedSchema.exactOptional(),
    error: ErrorSchema.exactOptional(),
    updated: UpdatedSchema.exactOptional(),
    valid: z.boolean().exactOptional(),
  }),
)

export type Contact = z.infer<typeof ContactSchema>

export const ContactResponseSchema = z.object({
  data: ContactSchema.exactOptional(),
  success: z.boolean().default(true).exactOptional(),
})

export type ContactResponse = z.infer<typeof ContactResponseSchema>

export const ContactUploadResponseSchema = z.object({
  data: z
    .object({
      contacts: z.array(ContactSchema).meta({ description: 'Uploaded contacts' }).exactOptional(),
      errors: z
        .array(ContactSchema)
        .meta({ description: 'Contacts that failed validation' })
        .exactOptional(),
      inserted: z.int().exactOptional(),
      submitted: z.int().exactOptional(),
      success: z.int().exactOptional(),
      updated: z.int().exactOptional(),
    })
    .exactOptional(),
  success: z.boolean().default(true).exactOptional(),
})

export type ContactUploadResponse = z.infer<typeof ContactUploadResponseSchema>

export const ContactsResponseSchema = z.intersection(
  PaginatedResponseSchema,
  z.object({ data: z.array(ContactSchema).exactOptional() }),
)

export type ContactsResponse = z.infer<typeof ContactsResponseSchema>

export const MessageSchema = z.object({
  contact: ContactIdentifiersSchema.exactOptional(),
  conversation: z.object({ id: z.string().exactOptional() }).exactOptional(),
  created: UpdatedSchema.exactOptional(),
  error: ErrorSchema.exactOptional(),
  id: z.string().exactOptional(),
  media: z
    .array(
      z.object({
        filename: z.string().exactOptional(),
        type: z.string().exactOptional(),
        url: z.string().exactOptional(),
      }),
    )
    .meta({ description: 'List of media objects attached to message' })
    .exactOptional(),
  message: z.string().exactOptional(),
  outgoing: z.boolean().exactOptional(),
  phoneNumber: z
    .string()
    .meta({ examples: ['+1234567890'] })
    .exactOptional(),
  price: z.number().exactOptional(),
  read: z.boolean().exactOptional(),
  segments: z.number().exactOptional(),
  status: z.string().exactOptional(),
  template: z.string().exactOptional(),
  updated: UpdatedSchema.exactOptional(),
})

export type Message = z.infer<typeof MessageSchema>

export const PhoneNumberSchema = z.object({
  active: z.boolean().exactOptional(),
  country: z.string().exactOptional(),
  number: z.string().exactOptional(),
})

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const ConversationSchema = z.object({
  closed: z.boolean().exactOptional(),
  contact: ContactIdentifiersSchema.exactOptional(),
  created: UpdatedSchema.exactOptional(),
  id: z.string().exactOptional(),
  lastMessage: MessageSchema.exactOptional(),
  phoneNumber: PhoneNumberSchema.exactOptional(),
  unread: z.array(z.string()).exactOptional(),
  updated: UpdatedSchema.exactOptional(),
})

export type Conversation = z.infer<typeof ConversationSchema>

export const ConversationResponseSchema = z.object({
  data: ConversationSchema.exactOptional(),
  success: z.boolean().exactOptional(),
})

export type ConversationResponse = z.infer<typeof ConversationResponseSchema>

export const ConversationsResponseSchema = z.intersection(
  PaginatedResponseSchema,
  z.object({ data: z.array(ConversationSchema).exactOptional() }),
)

export type ConversationsResponse = z.infer<typeof ConversationsResponseSchema>

export const ErrorResponseSchema = z.object({
  error: z
    .object({
      code: z
        .string()
        .meta({ examples: ['CONV-001'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Invalid conversation id'] })
        .exactOptional(),
    })
    .exactOptional(),
  success: z
    .boolean()
    .default(false)
    .meta({ examples: [false] })
    .exactOptional(),
})

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const MessageEventPayloadSchema = z.object({
  contact: ContactIdentifiersSchema.exactOptional(),
  error: z.string().exactOptional(),
  message: z.string().exactOptional(),
  status: z.string().exactOptional(),
})

export type MessageEventPayload = z.infer<typeof MessageEventPayloadSchema>

export const EventSchema = z.object({
  accountId: AccountIdSchema.exactOptional(),
  data: z.xor([AccountEventPayloadSchema, MessageEventPayloadSchema]).exactOptional(),
  eventId: z.string().exactOptional(),
  type: EventTypeSchema.exactOptional(),
})

export type Event = z.infer<typeof EventSchema>

export const MessageResponseSchema = z.object({
  data: MessageSchema.exactOptional(),
  success: z.boolean().exactOptional(),
})

export type MessageResponse = z.infer<typeof MessageResponseSchema>

export const MessagesResponseSchema = z.intersection(
  PaginatedResponseSchema,
  z.object({ data: z.array(MessageSchema).exactOptional() }),
)

export type MessagesResponse = z.infer<typeof MessagesResponseSchema>

export const SendMessagesRequestSchema = z.object({
  contacts: z.array(ContactRequestSchema).exactOptional(),
  conversationStrategy: z.string().exactOptional(),
  conversations: z
    .array(z.string())
    .meta({ description: 'List of conversation ids to send messages to' })
    .exactOptional(),
  filters: z
    .object({
      attributes: z.array(z.object({})).exactOptional(),
      tags: z.array(z.string()).exactOptional(),
    })
    .exactOptional(),
  media: z
    .array(z.object({ url: z.string().exactOptional() }))
    .meta({ description: 'List of media objects to attach to message' })
    .exactOptional(),
  phoneNumberFilter: z
    .object({ group: z.object({ id: z.string().exactOptional() }).exactOptional() })
    .exactOptional(),
  template: z.string().exactOptional(),
  type: z.enum(['SMS', 'MMS']).exactOptional(),
})

export type SendMessagesRequest = z.infer<typeof SendMessagesRequestSchema>

export const SendMessagesResponseSchema = z.object({
  data: z
    .object({
      estimatedPrice: z.number().exactOptional(),
      invalid: z.array(ContactSchema).exactOptional(),
      jobId: z.string().exactOptional(),
      messages: z.array(MessageSchema).exactOptional(),
      requested: z.int().exactOptional(),
      valid: z.int().exactOptional(),
    })
    .exactOptional(),
})

export type SendMessagesResponse = z.infer<typeof SendMessagesResponseSchema>

export const ShareFileResponseSchema = z.object({
  data: z
    .object({
      expires: z.iso.datetime({ offset: true }).exactOptional(),
      link: z.string().exactOptional(),
    })
    .exactOptional(),
  success: z.boolean().exactOptional(),
})

export type ShareFileResponse = z.infer<typeof ShareFileResponseSchema>

export const TemplateRequestSchema = z.object({
  name: z.string().exactOptional(),
  template: z
    .string()
    .meta({ examples: ['Hi {{{firstName}}}. Grab 20% off today only at ABC Shoes'] })
    .exactOptional(),
  type: z
    .enum(['SMS', 'Web'])
    .meta({ examples: ['SMS'] })
    .exactOptional(),
})

export type TemplateRequest = z.infer<typeof TemplateRequestSchema>

export const TemplateSchema = z.intersection(
  TemplateRequestSchema,
  z.object({ id: z.string().exactOptional() }),
)

export type Template = z.infer<typeof TemplateSchema>

export const TemplateResponseSchema = z.object({
  data: TemplateSchema.exactOptional(),
  success: z.boolean().exactOptional(),
})

export type TemplateResponse = z.infer<typeof TemplateResponseSchema>

export const TemplatesResponseSchema = z.intersection(
  PaginatedResponseSchema,
  z.object({ data: z.array(TemplateSchema).exactOptional() }),
)

export type TemplatesResponse = z.infer<typeof TemplatesResponseSchema>

export const TokenRequestSchema = z.object({
  client_id: z
    .string()
    .meta({ examples: ['00000000-0000-0000-0000-00000000000'] })
    .exactOptional(),
  client_secret: z
    .string()
    .meta({ examples: ['00000000-0000-0000-0000-00000000000'] })
    .exactOptional(),
  grant_type: z
    .string()
    .meta({ examples: ['client_credentials'] })
    .exactOptional(),
})

export type TokenRequest = z.infer<typeof TokenRequestSchema>

export const TokenResponseSchema = z.object({
  access_token: z.string().exactOptional(),
  token_type: z.string().exactOptional(),
})

export type TokenResponse = z.infer<typeof TokenResponseSchema>

export const WebhookSchema = z.object({
  eventTypes: z
    .array(
      z.enum([
        'message-received',
        'message-status',
        'message-sent',
        'conversation-closed',
        'contact-created',
        'contact-updated',
        'contact-removed',
      ]),
    )
    .exactOptional(),
  url: z.string().exactOptional(),
})

export type Webhook = z.infer<typeof WebhookSchema>

export const WebhookResponseSchema = z.object({
  data: WebhookSchema.exactOptional(),
  success: z.boolean().exactOptional(),
})

export type WebhookResponse = z.infer<typeof WebhookResponseSchema>

export const WebhooksResponseSchema = z.intersection(
  PaginatedResponseSchema,
  z.object({ data: z.array(WebhookSchema).exactOptional() }),
)

export type WebhooksResponse = z.infer<typeof WebhooksResponseSchema>

export const AccountIdParamsSchema = z.string()
export const ContactIdFilterParamsSchema = z.string()
export const ConversationIdFilterParamsSchema = z.string()
export const EmailParamsSchema = z.string()
export const EmailFilterParamsSchema = z.string()
export const FirstNameParamsSchema = z.string()
export const FirstNameFilterParamsSchema = z.string()
export const LastNameParamsSchema = z.string()
export const LastNameFilterParamsSchema = z.string()
export const LimitParamsSchema = z.coerce.bigint().pipe(z.int64().min(1n).max(100n))
export const MobileParamsSchema = z.string()
export const MobileFilterParamsSchema = z.string()
export const NameFilterParamsSchema = z.string()
export const OffsetParamsSchema = z.coerce.bigint().pipe(z.int64().min(0n))
export const TagsParamsSchema = z.string()
export const TagsFilterParamsSchema = z.string()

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
  content: { 'application/json': { schema: z.array(ContactRequestSchema) } },
  description: 'List of contacts',
  required: true,
}

export const postOauth2TokenHandler = defineHandler({
  json: TokenRequestSchema,
  response: TokenResponseSchema,
})

export const getV1AccountsAccountIdCampaignsHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({
    offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).exactOptional(),
    name: z.string().exactOptional(),
  }),
  response: CampaignsResponseSchema,
})

export const postV1AccountsAccountIdCampaignsHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  json: CampaignRequestSchema,
  response: CampaignResponseSchema,
})

export const getV1AccountsAccountIdCampaignsCampaignIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), campaignId: z.string() }),
  response: CampaignResponseSchema,
})

export const putV1AccountsAccountIdCampaignsCampaignIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), campaignId: z.string() }),
  response: CampaignResponseSchema,
})

export const deleteV1AccountsAccountIdCampaignsCampaignIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), campaignId: z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getV1AccountsAccountIdContactsHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({
    offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).exactOptional(),
    firstName: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
    mobile: z.string().exactOptional(),
    email: z.string().exactOptional(),
    tags: z.string().exactOptional(),
  }),
  response: ContactsResponseSchema,
})

export const postV1AccountsAccountIdContactsHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({ mergeStrategy: z.enum(['append', 'core', 'remove']).exactOptional() }),
  json: ContactRequestSchema,
  response: z.xor([ContactsResponseSchema, ContactUploadResponseSchema]),
})

export const getV1AccountsAccountIdContactsContactIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), contactId: z.string() }),
  response: ContactResponseSchema,
})

export const putV1AccountsAccountIdContactsContactIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), contactId: z.string() }),
  response: ContactResponseSchema,
})

export const deleteV1AccountsAccountIdContactsContactIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), contactId: z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getV1AccountsAccountIdConversationsHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({
    offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).exactOptional(),
  }),
  response: ConversationsResponseSchema,
})

export const getV1AccountsAccountIdConversationsConversationIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), conversationId: z.string() }),
  response: ConversationResponseSchema,
})

export const putV1AccountsAccountIdConversationsConversationIdCloseHandler = defineHandler({
  param: z.object({ accountId: z.string(), conversationId: z.string() }),
  response: ConversationResponseSchema,
})

export const getV1AccountsAccountIdMessagesHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({
    offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).exactOptional(),
    contactId: z.string().exactOptional(),
    conversationId: z.string().exactOptional(),
  }),
  response: MessagesResponseSchema,
})

export const postV1AccountsAccountIdMessagesHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  json: SendMessagesRequestSchema,
  response: SendMessagesResponseSchema,
})

export const getV1AccountsAccountIdMessagesMessageIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), messageId: z.string() }),
  response: MessageResponseSchema,
})

export const getV1AccountsAccountIdTemplatesHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  query: z.object({
    offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).exactOptional(),
    name: z.string().exactOptional(),
  }),
  response: TemplatesResponseSchema,
})

export const postV1AccountsAccountIdTemplatesHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  json: TemplateRequestSchema,
  response: TemplatesResponseSchema,
})

export const getV1AccountsAccountIdTemplatesTemplateIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), templateId: z.string() }),
  response: TemplateResponseSchema,
})

export const putV1AccountsAccountIdTemplatesTemplateIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), templateId: z.string() }),
  response: TemplateResponseSchema,
})

export const deleteV1AccountsAccountIdTemplatesTemplateIdHandler = defineHandler({
  param: z.object({ accountId: z.string(), templateId: z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getV1AccountsAccountIdWebhooksHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  response: WebhooksResponseSchema,
})

export const postV1AccountsAccountIdWebhooksHandler = defineHandler({
  param: z.object({ accountId: z.string() }),
  json: z
    .looseObject({
      eventTypes: z
        .array(
          z.enum([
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
        )
        .exactOptional(),
      url: z
        .url()
        .meta({ examples: ['https://myserver.com/send/callback/here'] })
        .exactOptional(),
    })
    .refine((val) => ['callbackUrl'].every((key) => key in val)),
  response: WebhookResponseSchema,
})

export const deleteV1AccountsAccountIdWebhooksUrlHandler = defineHandler({
  param: z.object({ accountId: z.string(), url: z.string() }),
})

export const postV1ToolsSharefileHandler = defineHandler({
  form: z.object({ media: z.file().exactOptional() }),
  response: ShareFileResponseSchema,
})
