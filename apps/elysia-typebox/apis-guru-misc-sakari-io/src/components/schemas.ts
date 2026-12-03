import { t } from 'elysia'

export const AccountIdSchema = t.String()

export const EventTypeSchema = t.UnionEnum(['account', 'messageStatus', 'messageIncoming'], {
  example: 'message',
  default: undefined,
})

export const AccountEventSchema = t.Object({
  accountId: t.Optional(AccountIdSchema),
  type: t.Optional(EventTypeSchema),
})

export const AccountEventPayloadSchema = t.Object({
  balance: t.Optional(t.Number({ format: 'double' })),
})

export const AttributeFilterSchema = t.Object({
  comparator: t.Optional(t.UnionEnum(['=', '<', '<=', '>', '>=', '!='], { default: undefined })),
  name: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const CampaignSchema = t.Object({ id: t.Optional(t.String()) })

export const CampaignRequestSchema = t.Object({
  filters: t.Optional(
    t.Object({
      attributes: t.Optional(t.Array(t.String())),
      contacts: t.Optional(t.Array(t.String())),
      tags: t.Optional(t.Array(t.String())),
    }),
  ),
  template: t.Optional(t.String()),
  trigger: t.Optional(
    t.Object({
      code: t.Optional(
        t.UnionEnum(['M', 'S', 'FU'], {
          description:
            'Campaign type specifies how it sources contacts and what event triggers its execution  Sort order\n  * `M` - Manual\n  * `S` - Scheduled\n  * `FU` - File Upload\n',
          default: undefined,
        }),
      ),
    }),
  ),
})

export const CampaignResponseSchema = t.Object({
  data: t.Optional(CampaignSchema),
  success: t.Optional(t.Boolean()),
})

export const PaginatedResponseSchema = t.Object({
  error: t.Optional(t.Object({ code: t.Optional(t.String()), message: t.Optional(t.String()) })),
  pagination: t.Optional(
    t.Object({
      limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      totalCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  success: t.Optional(t.Boolean()),
})

export const CampaignsResponseSchema = t.Intersect([
  PaginatedResponseSchema,
  t.Object({ data: t.Optional(t.Array(CampaignSchema)) }),
])

export const ContactIdentifiersSchema = t.Object({
  email: t.Optional(t.String({ example: 'chris@sakari.io' })),
  firstName: t.Optional(t.String({ example: 'Chris' })),
  id: t.Optional(t.String()),
  lastName: t.Optional(t.String({ example: 'Bloggs' })),
  mobile: t.Optional(
    t.Object({
      country: t.Optional(t.String()),
      number: t.Optional(t.String({ example: '123-456-7890' })),
    }),
  ),
})

export const TagSchema = t.Object({ tag: t.Optional(t.String()), visible: t.Optional(t.Boolean()) })

export const ContactRequestSchema = t.Intersect([
  ContactIdentifiersSchema,
  t.Object({ attributes: t.Optional(t.Object({})), tags: t.Optional(t.Array(TagSchema)) }),
])

export const UpdatedSchema = t.Object({
  at: t.Optional(t.Date()),
  by: t.Optional(
    t.Object({
      firstName: t.Optional(t.String({ example: 'Joe' })),
      id: t.Optional(t.String()),
      lastName: t.Optional(t.String({ example: 'Bloggs' })),
    }),
  ),
})

export const ErrorSchema = t.Object({
  code: t.Optional(t.String({ example: 'CONT-010' })),
  description: t.Optional(t.String({ example: 'Contact has requested no further communication' })),
})

export const ContactSchema = t.Intersect([
  ContactRequestSchema,
  t.Object({
    created: t.Optional(UpdatedSchema),
    error: t.Optional(ErrorSchema),
    updated: t.Optional(UpdatedSchema),
    valid: t.Optional(t.Boolean()),
  }),
])

export const ContactResponseSchema = t.Object({
  data: t.Optional(ContactSchema),
  success: t.Optional(t.Boolean({ default: true })),
})

export const ContactUploadResponseSchema = t.Object({
  data: t.Optional(
    t.Object({
      contacts: t.Optional(t.Array(ContactSchema, { description: 'Uploaded contacts' })),
      errors: t.Optional(
        t.Array(ContactSchema, { description: 'Contacts that failed validation' }),
      ),
      inserted: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      submitted: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      success: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      updated: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  success: t.Optional(t.Boolean({ default: true })),
})

export const ContactsResponseSchema = t.Intersect([
  PaginatedResponseSchema,
  t.Object({ data: t.Optional(t.Array(ContactSchema)) }),
])

export const MessageSchema = t.Object({
  contact: t.Optional(ContactIdentifiersSchema),
  conversation: t.Optional(t.Object({ id: t.Optional(t.String()) })),
  created: t.Optional(UpdatedSchema),
  error: t.Optional(ErrorSchema),
  id: t.Optional(t.String()),
  media: t.Optional(
    t.Array(
      t.Object({
        filename: t.Optional(t.String()),
        type: t.Optional(t.String()),
        url: t.Optional(t.String()),
      }),
      { description: 'List of media objects attached to message' },
    ),
  ),
  message: t.Optional(t.String()),
  outgoing: t.Optional(t.Boolean()),
  phoneNumber: t.Optional(t.String({ example: '+1234567890' })),
  price: t.Optional(t.Number()),
  read: t.Optional(t.Boolean()),
  segments: t.Optional(t.Number()),
  status: t.Optional(t.String()),
  template: t.Optional(t.String()),
  updated: t.Optional(UpdatedSchema),
})

export const PhoneNumberSchema = t.Object({
  active: t.Optional(t.Boolean()),
  country: t.Optional(t.String()),
  number: t.Optional(t.String()),
})

export const ConversationSchema = t.Object({
  closed: t.Optional(t.Boolean()),
  contact: t.Optional(ContactIdentifiersSchema),
  created: t.Optional(UpdatedSchema),
  id: t.Optional(t.String()),
  lastMessage: t.Optional(MessageSchema),
  phoneNumber: t.Optional(PhoneNumberSchema),
  unread: t.Optional(t.Array(t.String())),
  updated: t.Optional(UpdatedSchema),
})

export const ConversationResponseSchema = t.Object({
  data: t.Optional(ConversationSchema),
  success: t.Optional(t.Boolean()),
})

export const ConversationsResponseSchema = t.Intersect([
  PaginatedResponseSchema,
  t.Object({ data: t.Optional(t.Array(ConversationSchema)) }),
])

export const ErrorResponseSchema = t.Object({
  error: t.Optional(
    t.Object({
      code: t.Optional(t.String({ example: 'CONV-001' })),
      message: t.Optional(t.String({ example: 'Invalid conversation id' })),
    }),
  ),
  success: t.Optional(t.Boolean({ example: false, default: false })),
})

export const MessageEventPayloadSchema = t.Object({
  contact: t.Optional(ContactIdentifiersSchema),
  error: t.Optional(t.String()),
  message: t.Optional(t.String()),
  status: t.Optional(t.String()),
})

export const EventSchema = t.Object({
  accountId: t.Optional(AccountIdSchema),
  data: t.Optional(t.Union([AccountEventPayloadSchema, MessageEventPayloadSchema])),
  eventId: t.Optional(t.String()),
  type: t.Optional(EventTypeSchema),
})

export const MessageResponseSchema = t.Object({
  data: t.Optional(MessageSchema),
  success: t.Optional(t.Boolean()),
})

export const MessagesResponseSchema = t.Intersect([
  PaginatedResponseSchema,
  t.Object({ data: t.Optional(t.Array(MessageSchema)) }),
])

export const SendMessagesRequestSchema = t.Object({
  contacts: t.Optional(t.Array(ContactRequestSchema)),
  conversationStrategy: t.Optional(t.String()),
  conversations: t.Optional(
    t.Array(t.String(), { description: 'List of conversation ids to send messages to' }),
  ),
  filters: t.Optional(
    t.Object({
      attributes: t.Optional(t.Array(t.Object({}))),
      tags: t.Optional(t.Array(t.String())),
    }),
  ),
  media: t.Optional(
    t.Array(t.Object({ url: t.Optional(t.String()) }), {
      description: 'List of media objects to attach to message',
    }),
  ),
  phoneNumberFilter: t.Optional(
    t.Object({ group: t.Optional(t.Object({ id: t.Optional(t.String()) })) }),
  ),
  template: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['SMS', 'MMS'], { default: undefined })),
})

export const SendMessagesResponseSchema = t.Object({
  data: t.Optional(
    t.Object({
      estimatedPrice: t.Optional(t.Number({ format: 'double' })),
      invalid: t.Optional(t.Array(ContactSchema)),
      jobId: t.Optional(t.String()),
      messages: t.Optional(t.Array(MessageSchema)),
      requested: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      valid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
})

export const ShareFileResponseSchema = t.Object({
  data: t.Optional(t.Object({ expires: t.Optional(t.Date()), link: t.Optional(t.String()) })),
  success: t.Optional(t.Boolean()),
})

export const TemplateRequestSchema = t.Object({
  name: t.Optional(t.String()),
  template: t.Optional(
    t.String({ example: 'Hi {{{firstName}}}. Grab 20% off today only at ABC Shoes' }),
  ),
  type: t.Optional(t.UnionEnum(['SMS', 'Web'], { example: 'SMS', default: undefined })),
})

export const TemplateSchema = t.Intersect([
  TemplateRequestSchema,
  t.Object({ id: t.Optional(t.String()) }),
])

export const TemplateResponseSchema = t.Object({
  data: t.Optional(TemplateSchema),
  success: t.Optional(t.Boolean()),
})

export const TemplatesResponseSchema = t.Intersect([
  PaginatedResponseSchema,
  t.Object({ data: t.Optional(t.Array(TemplateSchema)) }),
])

export const TokenRequestSchema = t.Object({
  client_id: t.Optional(t.String({ example: '00000000-0000-0000-0000-00000000000' })),
  client_secret: t.Optional(t.String({ example: '00000000-0000-0000-0000-00000000000' })),
  grant_type: t.Optional(t.String({ example: 'client_credentials' })),
})

export const TokenResponseSchema = t.Object({
  access_token: t.Optional(t.String()),
  token_type: t.Optional(t.String()),
})

export const WebhookSchema = t.Object({
  eventTypes: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'message-received',
          'message-status',
          'message-sent',
          'conversation-closed',
          'contact-created',
          'contact-updated',
          'contact-removed',
        ],
        { default: undefined },
      ),
    ),
  ),
  url: t.Optional(t.String()),
})

export const WebhookResponseSchema = t.Object({
  data: t.Optional(WebhookSchema),
  success: t.Optional(t.Boolean()),
})

export const WebhooksResponseSchema = t.Intersect([
  PaginatedResponseSchema,
  t.Object({ data: t.Optional(t.Array(WebhookSchema)) }),
])
