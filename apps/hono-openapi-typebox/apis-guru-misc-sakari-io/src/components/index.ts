import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const AccountIdSchema = Type.String({ ref: 'AccountId' })

export type AccountId = Static<typeof AccountIdSchema>

export const EventTypeSchema = Type.Union(
  [Type.Literal('account'), Type.Literal('messageStatus'), Type.Literal('messageIncoming')],
  { ref: 'EventType', examples: ['message'] },
)

export type EventType = Static<typeof EventTypeSchema>

export const AccountEventSchema = Type.Object(
  { accountId: Type.Optional(AccountIdSchema), type: Type.Optional(EventTypeSchema) },
  { ref: 'AccountEvent' },
)

export type AccountEvent = Static<typeof AccountEventSchema>

export const AccountEventPayloadSchema = Type.Object(
  { balance: Type.Optional(Type.Number()) },
  { ref: 'AccountEventPayload' },
)

export type AccountEventPayload = Static<typeof AccountEventPayloadSchema>

export const AttributeFilterSchema = Type.Object(
  {
    comparator: Type.Optional(
      Type.Union([
        Type.Literal('='),
        Type.Literal('<'),
        Type.Literal('<='),
        Type.Literal('>'),
        Type.Literal('>='),
        Type.Literal('!='),
      ]),
    ),
    name: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'AttributeFilter' },
)

export type AttributeFilter = Static<typeof AttributeFilterSchema>

export const CampaignSchema = Type.Object({ id: Type.Optional(Type.String()) }, { ref: 'Campaign' })

export type Campaign = Static<typeof CampaignSchema>

export const CampaignRequestSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Object({
        attributes: Type.Optional(Type.Array(Type.String())),
        contacts: Type.Optional(Type.Array(Type.String())),
        tags: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    template: Type.Optional(Type.String()),
    trigger: Type.Optional(
      Type.Object({
        code: Type.Optional(
          Type.Union([Type.Literal('M'), Type.Literal('S'), Type.Literal('FU')], {
            description:
              'Campaign type specifies how it sources contacts and what event triggers its execution  Sort order\n  * `M` - Manual\n  * `S` - Scheduled\n  * `FU` - File Upload\n',
          }),
        ),
      }),
    ),
  },
  { ref: 'CampaignRequest' },
)

export type CampaignRequest = Static<typeof CampaignRequestSchema>

export const CampaignResponseSchema = Type.Object(
  { data: Type.Optional(CampaignSchema), success: Type.Optional(Type.Boolean()) },
  { ref: 'CampaignResponse' },
)

export type CampaignResponse = Static<typeof CampaignResponseSchema>

export const PaginatedResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Object({ code: Type.Optional(Type.String()), message: Type.Optional(Type.String()) }),
    ),
    pagination: Type.Optional(
      Type.Object({
        limit: Type.Optional(Type.Integer()),
        offset: Type.Optional(Type.Integer()),
        totalCount: Type.Optional(Type.Integer()),
      }),
    ),
    success: Type.Optional(Type.Boolean()),
  },
  { ref: 'PaginatedResponse' },
)

export type PaginatedResponse = Static<typeof PaginatedResponseSchema>

export const CampaignsResponseSchema = Type.Intersect(
  [PaginatedResponseSchema, Type.Object({ data: Type.Optional(Type.Array(CampaignSchema)) })],
  { ref: 'CampaignsResponse' },
)

export type CampaignsResponse = Static<typeof CampaignsResponseSchema>

export const ContactIdentifiersSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ examples: ['chris@sakari.io'] })),
    firstName: Type.Optional(Type.String({ examples: ['Chris'] })),
    id: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String({ examples: ['Bloggs'] })),
    mobile: Type.Optional(
      Type.Object({
        country: Type.Optional(Type.String()),
        number: Type.Optional(Type.String({ examples: ['123-456-7890'] })),
      }),
    ),
  },
  { ref: 'ContactIdentifiers' },
)

export type ContactIdentifiers = Static<typeof ContactIdentifiersSchema>

export const TagSchema = Type.Object(
  { tag: Type.Optional(Type.String()), visible: Type.Optional(Type.Boolean()) },
  { ref: 'Tag' },
)

export type Tag = Static<typeof TagSchema>

export const ContactRequestSchema = Type.Intersect(
  [
    ContactIdentifiersSchema,
    Type.Object({
      attributes: Type.Optional(Type.Object({})),
      tags: Type.Optional(Type.Array(TagSchema)),
    }),
  ],
  { ref: 'ContactRequest' },
)

export type ContactRequest = Static<typeof ContactRequestSchema>

export const UpdatedSchema = Type.Object(
  {
    at: Type.Optional(Type.String({ format: 'date-time' })),
    by: Type.Optional(
      Type.Object({
        firstName: Type.Optional(Type.String({ examples: ['Joe'] })),
        id: Type.Optional(Type.String()),
        lastName: Type.Optional(Type.String({ examples: ['Bloggs'] })),
      }),
    ),
  },
  { ref: 'Updated' },
)

export type Updated = Static<typeof UpdatedSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ examples: ['CONT-010'] })),
    description: Type.Optional(
      Type.String({ examples: ['Contact has requested no further communication'] }),
    ),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const ContactSchema = Type.Intersect(
  [
    ContactRequestSchema,
    Type.Object({
      created: Type.Optional(UpdatedSchema),
      error: Type.Optional(ErrorSchema),
      updated: Type.Optional(UpdatedSchema),
      valid: Type.Optional(Type.Boolean()),
    }),
  ],
  { ref: 'Contact' },
)

export type Contact = Static<typeof ContactSchema>

export const ContactResponseSchema = Type.Object(
  { data: Type.Optional(ContactSchema), success: Type.Optional(Type.Boolean({ default: true })) },
  { ref: 'ContactResponse' },
)

export type ContactResponse = Static<typeof ContactResponseSchema>

export const ContactUploadResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        contacts: Type.Optional(Type.Array(ContactSchema, { description: 'Uploaded contacts' })),
        errors: Type.Optional(
          Type.Array(ContactSchema, { description: 'Contacts that failed validation' }),
        ),
        inserted: Type.Optional(Type.Integer()),
        submitted: Type.Optional(Type.Integer()),
        success: Type.Optional(Type.Integer()),
        updated: Type.Optional(Type.Integer()),
      }),
    ),
    success: Type.Optional(Type.Boolean({ default: true })),
  },
  { ref: 'ContactUploadResponse' },
)

export type ContactUploadResponse = Static<typeof ContactUploadResponseSchema>

export const ContactsResponseSchema = Type.Intersect(
  [PaginatedResponseSchema, Type.Object({ data: Type.Optional(Type.Array(ContactSchema)) })],
  { ref: 'ContactsResponse' },
)

export type ContactsResponse = Static<typeof ContactsResponseSchema>

export const MessageSchema = Type.Object(
  {
    contact: Type.Optional(ContactIdentifiersSchema),
    conversation: Type.Optional(Type.Object({ id: Type.Optional(Type.String()) })),
    created: Type.Optional(UpdatedSchema),
    error: Type.Optional(ErrorSchema),
    id: Type.Optional(Type.String()),
    media: Type.Optional(
      Type.Array(
        Type.Object({
          filename: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          url: Type.Optional(Type.String()),
        }),
        { description: 'List of media objects attached to message' },
      ),
    ),
    message: Type.Optional(Type.String()),
    outgoing: Type.Optional(Type.Boolean()),
    phoneNumber: Type.Optional(Type.String({ examples: ['+1234567890'] })),
    price: Type.Optional(Type.Number()),
    read: Type.Optional(Type.Boolean()),
    segments: Type.Optional(Type.Number()),
    status: Type.Optional(Type.String()),
    template: Type.Optional(Type.String()),
    updated: Type.Optional(UpdatedSchema),
  },
  { ref: 'Message' },
)

export type Message = Static<typeof MessageSchema>

export const PhoneNumberSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean()),
    country: Type.Optional(Type.String()),
    number: Type.Optional(Type.String()),
  },
  { ref: 'PhoneNumber' },
)

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const ConversationSchema = Type.Object(
  {
    closed: Type.Optional(Type.Boolean()),
    contact: Type.Optional(ContactIdentifiersSchema),
    created: Type.Optional(UpdatedSchema),
    id: Type.Optional(Type.String()),
    lastMessage: Type.Optional(MessageSchema),
    phoneNumber: Type.Optional(PhoneNumberSchema),
    unread: Type.Optional(Type.Array(Type.String())),
    updated: Type.Optional(UpdatedSchema),
  },
  { ref: 'Conversation' },
)

export type Conversation = Static<typeof ConversationSchema>

export const ConversationResponseSchema = Type.Object(
  { data: Type.Optional(ConversationSchema), success: Type.Optional(Type.Boolean()) },
  { ref: 'ConversationResponse' },
)

export type ConversationResponse = Static<typeof ConversationResponseSchema>

export const ConversationsResponseSchema = Type.Intersect(
  [PaginatedResponseSchema, Type.Object({ data: Type.Optional(Type.Array(ConversationSchema)) })],
  { ref: 'ConversationsResponse' },
)

export type ConversationsResponse = Static<typeof ConversationsResponseSchema>

export const ErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Object({
        code: Type.Optional(Type.String({ examples: ['CONV-001'] })),
        message: Type.Optional(Type.String({ examples: ['Invalid conversation id'] })),
      }),
    ),
    success: Type.Optional(Type.Boolean({ examples: [false], default: false })),
  },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const MessageEventPayloadSchema = Type.Object(
  {
    contact: Type.Optional(ContactIdentifiersSchema),
    error: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
  },
  { ref: 'MessageEventPayload' },
)

export type MessageEventPayload = Static<typeof MessageEventPayloadSchema>

export const EventSchema = Type.Object(
  {
    accountId: Type.Optional(AccountIdSchema),
    data: Type.Optional(Type.Union([AccountEventPayloadSchema, MessageEventPayloadSchema])),
    eventId: Type.Optional(Type.String()),
    type: Type.Optional(EventTypeSchema),
  },
  { ref: 'Event' },
)

export type Event = Static<typeof EventSchema>

export const MessageResponseSchema = Type.Object(
  { data: Type.Optional(MessageSchema), success: Type.Optional(Type.Boolean()) },
  { ref: 'MessageResponse' },
)

export type MessageResponse = Static<typeof MessageResponseSchema>

export const MessagesResponseSchema = Type.Intersect(
  [PaginatedResponseSchema, Type.Object({ data: Type.Optional(Type.Array(MessageSchema)) })],
  { ref: 'MessagesResponse' },
)

export type MessagesResponse = Static<typeof MessagesResponseSchema>

export const SendMessagesRequestSchema = Type.Object(
  {
    contacts: Type.Optional(Type.Array(ContactRequestSchema)),
    conversationStrategy: Type.Optional(Type.String()),
    conversations: Type.Optional(
      Type.Array(Type.String(), { description: 'List of conversation ids to send messages to' }),
    ),
    filters: Type.Optional(
      Type.Object({
        attributes: Type.Optional(Type.Array(Type.Object({}))),
        tags: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    media: Type.Optional(
      Type.Array(Type.Object({ url: Type.Optional(Type.String()) }), {
        description: 'List of media objects to attach to message',
      }),
    ),
    phoneNumberFilter: Type.Optional(
      Type.Object({ group: Type.Optional(Type.Object({ id: Type.Optional(Type.String()) })) }),
    ),
    template: Type.Optional(Type.String()),
    type: Type.Optional(Type.Union([Type.Literal('SMS'), Type.Literal('MMS')])),
  },
  { ref: 'SendMessagesRequest' },
)

export type SendMessagesRequest = Static<typeof SendMessagesRequestSchema>

export const SendMessagesResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        estimatedPrice: Type.Optional(Type.Number()),
        invalid: Type.Optional(Type.Array(ContactSchema)),
        jobId: Type.Optional(Type.String()),
        messages: Type.Optional(Type.Array(MessageSchema)),
        requested: Type.Optional(Type.Integer()),
        valid: Type.Optional(Type.Integer()),
      }),
    ),
  },
  { ref: 'SendMessagesResponse' },
)

export type SendMessagesResponse = Static<typeof SendMessagesResponseSchema>

export const ShareFileResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        expires: Type.Optional(Type.String({ format: 'date-time' })),
        link: Type.Optional(Type.String()),
      }),
    ),
    success: Type.Optional(Type.Boolean()),
  },
  { ref: 'ShareFileResponse' },
)

export type ShareFileResponse = Static<typeof ShareFileResponseSchema>

export const TemplateRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    template: Type.Optional(
      Type.String({ examples: ['Hi {{{firstName}}}. Grab 20% off today only at ABC Shoes'] }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('SMS'), Type.Literal('Web')], { examples: ['SMS'] }),
    ),
  },
  { ref: 'TemplateRequest' },
)

export type TemplateRequest = Static<typeof TemplateRequestSchema>

export const TemplateSchema = Type.Intersect(
  [TemplateRequestSchema, Type.Object({ id: Type.Optional(Type.String()) })],
  { ref: 'Template' },
)

export type Template = Static<typeof TemplateSchema>

export const TemplateResponseSchema = Type.Object(
  { data: Type.Optional(TemplateSchema), success: Type.Optional(Type.Boolean()) },
  { ref: 'TemplateResponse' },
)

export type TemplateResponse = Static<typeof TemplateResponseSchema>

export const TemplatesResponseSchema = Type.Intersect(
  [PaginatedResponseSchema, Type.Object({ data: Type.Optional(Type.Array(TemplateSchema)) })],
  { ref: 'TemplatesResponse' },
)

export type TemplatesResponse = Static<typeof TemplatesResponseSchema>

export const TokenRequestSchema = Type.Object(
  {
    client_id: Type.Optional(Type.String({ examples: ['00000000-0000-0000-0000-00000000000'] })),
    client_secret: Type.Optional(
      Type.String({ examples: ['00000000-0000-0000-0000-00000000000'] }),
    ),
    grant_type: Type.Optional(Type.String({ examples: ['client_credentials'] })),
  },
  { ref: 'TokenRequest' },
)

export type TokenRequest = Static<typeof TokenRequestSchema>

export const TokenResponseSchema = Type.Object(
  { access_token: Type.Optional(Type.String()), token_type: Type.Optional(Type.String()) },
  { ref: 'TokenResponse' },
)

export type TokenResponse = Static<typeof TokenResponseSchema>

export const WebhookSchema = Type.Object(
  {
    eventTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('message-received'),
          Type.Literal('message-status'),
          Type.Literal('message-sent'),
          Type.Literal('conversation-closed'),
          Type.Literal('contact-created'),
          Type.Literal('contact-updated'),
          Type.Literal('contact-removed'),
        ]),
      ),
    ),
    url: Type.Optional(Type.String()),
  },
  { ref: 'Webhook' },
)

export type Webhook = Static<typeof WebhookSchema>

export const WebhookResponseSchema = Type.Object(
  { data: Type.Optional(WebhookSchema), success: Type.Optional(Type.Boolean()) },
  { ref: 'WebhookResponse' },
)

export type WebhookResponse = Static<typeof WebhookResponseSchema>

export const WebhooksResponseSchema = Type.Intersect(
  [PaginatedResponseSchema, Type.Object({ data: Type.Optional(Type.Array(WebhookSchema)) })],
  { ref: 'WebhooksResponse' },
)

export type WebhooksResponse = Static<typeof WebhooksResponseSchema>

export const AccountIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ContactIdFilterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ConversationIdFilterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EmailParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EmailFilterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FirstNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FirstNameFilterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LastNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LastNameFilterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 1,
          () => 'must be >= 1',
        ),
        (value) => Number(value) <= 100,
        () => 'must be <= 100',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const MobileParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MobileFilterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NameFilterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 0,
        () => 'must be >= 0',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const TagsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TagsFilterParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const SakariAuthSecurityScheme = {
  flows: {
    clientCredentials: { scopes: { 'messages:send': 'Send messages' }, tokenUrl: '/oauth2/token' },
  },
  type: 'oauth2',
}

export const ContactRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ContactRequestSchema)) } },
  description: 'Pet object that needs to be added to the store',
  required: true,
}
export const ContactsRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ContactRequestSchema))) },
  },
  description: 'List of contacts',
  required: true,
}
