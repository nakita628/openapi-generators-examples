import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AccountIdSchema = z.string().meta({ ref: 'AccountId' })

export type AccountId = z.infer<typeof AccountIdSchema>

export const EventTypeSchema = z
  .enum(['account', 'messageStatus', 'messageIncoming'])
  .meta({ examples: ['message'] })
  .meta({ ref: 'EventType' })

export type EventType = z.infer<typeof EventTypeSchema>

export const AccountEventSchema = z
  .object({ accountId: AccountIdSchema.exactOptional(), type: EventTypeSchema.exactOptional() })
  .meta({ ref: 'AccountEvent' })

export type AccountEvent = z.infer<typeof AccountEventSchema>

export const AccountEventPayloadSchema = z
  .object({ balance: z.number().exactOptional() })
  .meta({ ref: 'AccountEventPayload' })

export type AccountEventPayload = z.infer<typeof AccountEventPayloadSchema>

export const AttributeFilterSchema = z
  .object({
    comparator: z.enum(['=', '<', '<=', '>', '>=', '!=']).exactOptional(),
    name: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({ ref: 'AttributeFilter' })

export type AttributeFilter = z.infer<typeof AttributeFilterSchema>

export const CampaignSchema = z.object({ id: z.string().exactOptional() }).meta({ ref: 'Campaign' })

export type Campaign = z.infer<typeof CampaignSchema>

export const CampaignRequestSchema = z
  .object({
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
  .meta({ ref: 'CampaignRequest' })

export type CampaignRequest = z.infer<typeof CampaignRequestSchema>

export const CampaignResponseSchema = z
  .object({ data: CampaignSchema.exactOptional(), success: z.boolean().exactOptional() })
  .meta({ ref: 'CampaignResponse' })

export type CampaignResponse = z.infer<typeof CampaignResponseSchema>

export const PaginatedResponseSchema = z
  .object({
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
  .meta({ ref: 'PaginatedResponse' })

export type PaginatedResponse = z.infer<typeof PaginatedResponseSchema>

export const CampaignsResponseSchema = z
  .intersection(
    PaginatedResponseSchema,
    z.object({ data: z.array(CampaignSchema).exactOptional() }),
  )
  .meta({ ref: 'CampaignsResponse' })

export type CampaignsResponse = z.infer<typeof CampaignsResponseSchema>

export const ContactIdentifiersSchema = z
  .object({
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
  .meta({ ref: 'ContactIdentifiers' })

export type ContactIdentifiers = z.infer<typeof ContactIdentifiersSchema>

export const TagSchema = z
  .object({ tag: z.string().exactOptional(), visible: z.boolean().exactOptional() })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const ContactRequestSchema = z
  .intersection(
    ContactIdentifiersSchema,
    z.object({
      attributes: z.object({}).exactOptional(),
      tags: z.array(TagSchema).exactOptional(),
    }),
  )
  .meta({ ref: 'ContactRequest' })

export type ContactRequest = z.infer<typeof ContactRequestSchema>

export const UpdatedSchema = z
  .object({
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
  .meta({ ref: 'Updated' })

export type Updated = z.infer<typeof UpdatedSchema>

export const ErrorSchema = z
  .object({
    code: z
      .string()
      .meta({ examples: ['CONT-010'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ examples: ['Contact has requested no further communication'] })
      .exactOptional(),
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const ContactSchema = z
  .intersection(
    ContactRequestSchema,
    z.object({
      created: UpdatedSchema.exactOptional(),
      error: ErrorSchema.exactOptional(),
      updated: UpdatedSchema.exactOptional(),
      valid: z.boolean().exactOptional(),
    }),
  )
  .meta({ ref: 'Contact' })

export type Contact = z.infer<typeof ContactSchema>

export const ContactResponseSchema = z
  .object({
    data: ContactSchema.exactOptional(),
    success: z.boolean().default(true).exactOptional(),
  })
  .meta({ ref: 'ContactResponse' })

export type ContactResponse = z.infer<typeof ContactResponseSchema>

export const ContactUploadResponseSchema = z
  .object({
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
  .meta({ ref: 'ContactUploadResponse' })

export type ContactUploadResponse = z.infer<typeof ContactUploadResponseSchema>

export const ContactsResponseSchema = z
  .intersection(PaginatedResponseSchema, z.object({ data: z.array(ContactSchema).exactOptional() }))
  .meta({ ref: 'ContactsResponse' })

export type ContactsResponse = z.infer<typeof ContactsResponseSchema>

export const MessageSchema = z
  .object({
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
  .meta({ ref: 'Message' })

export type Message = z.infer<typeof MessageSchema>

export const PhoneNumberSchema = z
  .object({
    active: z.boolean().exactOptional(),
    country: z.string().exactOptional(),
    number: z.string().exactOptional(),
  })
  .meta({ ref: 'PhoneNumber' })

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const ConversationSchema = z
  .object({
    closed: z.boolean().exactOptional(),
    contact: ContactIdentifiersSchema.exactOptional(),
    created: UpdatedSchema.exactOptional(),
    id: z.string().exactOptional(),
    lastMessage: MessageSchema.exactOptional(),
    phoneNumber: PhoneNumberSchema.exactOptional(),
    unread: z.array(z.string()).exactOptional(),
    updated: UpdatedSchema.exactOptional(),
  })
  .meta({ ref: 'Conversation' })

export type Conversation = z.infer<typeof ConversationSchema>

export const ConversationResponseSchema = z
  .object({ data: ConversationSchema.exactOptional(), success: z.boolean().exactOptional() })
  .meta({ ref: 'ConversationResponse' })

export type ConversationResponse = z.infer<typeof ConversationResponseSchema>

export const ConversationsResponseSchema = z
  .intersection(
    PaginatedResponseSchema,
    z.object({ data: z.array(ConversationSchema).exactOptional() }),
  )
  .meta({ ref: 'ConversationsResponse' })

export type ConversationsResponse = z.infer<typeof ConversationsResponseSchema>

export const ErrorResponseSchema = z
  .object({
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
  .meta({ ref: 'ErrorResponse' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const MessageEventPayloadSchema = z
  .object({
    contact: ContactIdentifiersSchema.exactOptional(),
    error: z.string().exactOptional(),
    message: z.string().exactOptional(),
    status: z.string().exactOptional(),
  })
  .meta({ ref: 'MessageEventPayload' })

export type MessageEventPayload = z.infer<typeof MessageEventPayloadSchema>

export const EventSchema = z
  .object({
    accountId: AccountIdSchema.exactOptional(),
    data: z.xor([AccountEventPayloadSchema, MessageEventPayloadSchema]).exactOptional(),
    eventId: z.string().exactOptional(),
    type: EventTypeSchema.exactOptional(),
  })
  .meta({ ref: 'Event' })

export type Event = z.infer<typeof EventSchema>

export const MessageResponseSchema = z
  .object({ data: MessageSchema.exactOptional(), success: z.boolean().exactOptional() })
  .meta({ ref: 'MessageResponse' })

export type MessageResponse = z.infer<typeof MessageResponseSchema>

export const MessagesResponseSchema = z
  .intersection(PaginatedResponseSchema, z.object({ data: z.array(MessageSchema).exactOptional() }))
  .meta({ ref: 'MessagesResponse' })

export type MessagesResponse = z.infer<typeof MessagesResponseSchema>

export const SendMessagesRequestSchema = z
  .object({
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
  .meta({ ref: 'SendMessagesRequest' })

export type SendMessagesRequest = z.infer<typeof SendMessagesRequestSchema>

export const SendMessagesResponseSchema = z
  .object({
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
  .meta({ ref: 'SendMessagesResponse' })

export type SendMessagesResponse = z.infer<typeof SendMessagesResponseSchema>

export const ShareFileResponseSchema = z
  .object({
    data: z
      .object({
        expires: z.iso.datetime({ offset: true }).exactOptional(),
        link: z.string().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ShareFileResponse' })

export type ShareFileResponse = z.infer<typeof ShareFileResponseSchema>

export const TemplateRequestSchema = z
  .object({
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
  .meta({ ref: 'TemplateRequest' })

export type TemplateRequest = z.infer<typeof TemplateRequestSchema>

export const TemplateSchema = z
  .intersection(TemplateRequestSchema, z.object({ id: z.string().exactOptional() }))
  .meta({ ref: 'Template' })

export type Template = z.infer<typeof TemplateSchema>

export const TemplateResponseSchema = z
  .object({ data: TemplateSchema.exactOptional(), success: z.boolean().exactOptional() })
  .meta({ ref: 'TemplateResponse' })

export type TemplateResponse = z.infer<typeof TemplateResponseSchema>

export const TemplatesResponseSchema = z
  .intersection(
    PaginatedResponseSchema,
    z.object({ data: z.array(TemplateSchema).exactOptional() }),
  )
  .meta({ ref: 'TemplatesResponse' })

export type TemplatesResponse = z.infer<typeof TemplatesResponseSchema>

export const TokenRequestSchema = z
  .object({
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
  .meta({ ref: 'TokenRequest' })

export type TokenRequest = z.infer<typeof TokenRequestSchema>

export const TokenResponseSchema = z
  .object({ access_token: z.string().exactOptional(), token_type: z.string().exactOptional() })
  .meta({ ref: 'TokenResponse' })

export type TokenResponse = z.infer<typeof TokenResponseSchema>

export const WebhookSchema = z
  .object({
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
  .meta({ ref: 'Webhook' })

export type Webhook = z.infer<typeof WebhookSchema>

export const WebhookResponseSchema = z
  .object({ data: WebhookSchema.exactOptional(), success: z.boolean().exactOptional() })
  .meta({ ref: 'WebhookResponse' })

export type WebhookResponse = z.infer<typeof WebhookResponseSchema>

export const WebhooksResponseSchema = z
  .intersection(PaginatedResponseSchema, z.object({ data: z.array(WebhookSchema).exactOptional() }))
  .meta({ ref: 'WebhooksResponse' })

export type WebhooksResponse = z.infer<typeof WebhooksResponseSchema>

export const AccountIdParamsSchema = resolver(z.string())
export const ContactIdFilterParamsSchema = resolver(z.string())
export const ConversationIdFilterParamsSchema = resolver(z.string())
export const EmailParamsSchema = resolver(z.string())
export const EmailFilterParamsSchema = resolver(z.string())
export const FirstNameParamsSchema = resolver(z.string())
export const FirstNameFilterParamsSchema = resolver(z.string())
export const LastNameParamsSchema = resolver(z.string())
export const LastNameFilterParamsSchema = resolver(z.string())
export const LimitParamsSchema = resolver(z.coerce.bigint().pipe(z.int64().min(1n).max(100n)))
export const MobileParamsSchema = resolver(z.string())
export const MobileFilterParamsSchema = resolver(z.string())
export const NameFilterParamsSchema = resolver(z.string())
export const OffsetParamsSchema = resolver(z.coerce.bigint().pipe(z.int64().min(0n)))
export const TagsParamsSchema = resolver(z.string())
export const TagsFilterParamsSchema = resolver(z.string())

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
  content: { 'application/json': { schema: resolver(z.array(ContactRequestSchema)) } },
  description: 'List of contacts',
  required: true,
}
