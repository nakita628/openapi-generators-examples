import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const AccountIdSchema = Schema.String.annotate({ identifier: 'AccountId' })

export type AccountId = Schema.Schema.Type<typeof AccountIdSchema>

export const EventTypeSchema = Schema.Literals(['account', 'messageStatus', 'messageIncoming'])
  .annotate({ jsonSchemaExamples: ['message'] })
  .annotate({ identifier: 'EventType' })

export type EventType = Schema.Schema.Type<typeof EventTypeSchema>

export const AccountEventSchema = Schema.Struct({
  accountId: Schema.optionalKey(AccountIdSchema),
  type: Schema.optionalKey(EventTypeSchema),
}).annotate({ identifier: 'AccountEvent' })

export type AccountEvent = Schema.Schema.Type<typeof AccountEventSchema>

export const AccountEventPayloadSchema = Schema.Struct({
  balance: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'AccountEventPayload' })

export type AccountEventPayload = Schema.Schema.Type<typeof AccountEventPayloadSchema>

export const AttributeFilterSchema = Schema.Struct({
  comparator: Schema.optionalKey(Schema.Literals(['=', '<', '<=', '>', '>=', '!='])),
  name: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AttributeFilter' })

export type AttributeFilter = Schema.Schema.Type<typeof AttributeFilterSchema>

export const CampaignSchema = Schema.Struct({ id: Schema.optionalKey(Schema.String) }).annotate({
  identifier: 'Campaign',
})

export type Campaign = Schema.Schema.Type<typeof CampaignSchema>

export const CampaignRequestSchema = Schema.Struct({
  filters: Schema.optionalKey(
    Schema.Struct({
      attributes: Schema.optionalKey(Schema.Array(Schema.String)),
      contacts: Schema.optionalKey(Schema.Array(Schema.String)),
      tags: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  template: Schema.optionalKey(Schema.String),
  trigger: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Literals(['M', 'S', 'FU']).annotate({
          description:
            'Campaign type specifies how it sources contacts and what event triggers its execution  Sort order\n  * `M` - Manual\n  * `S` - Scheduled\n  * `FU` - File Upload\n',
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'CampaignRequest' })

export type CampaignRequest = Schema.Schema.Type<typeof CampaignRequestSchema>

export const CampaignResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CampaignSchema),
  success: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'CampaignResponse' })

export type CampaignResponse = Schema.Schema.Type<typeof CampaignResponseSchema>

export const PaginatedResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      message: Schema.optionalKey(Schema.String),
    }),
  ),
  pagination: Schema.optionalKey(
    Schema.Struct({
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  success: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'PaginatedResponse' })

export type PaginatedResponse = Schema.Schema.Type<typeof PaginatedResponseSchema>

export const CampaignsResponseSchema = (() => {
  const M0 = PaginatedResponseSchema
  const M1 = Schema.Struct({ data: Schema.optionalKey(Schema.Array(CampaignSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CampaignsResponse' })

export type CampaignsResponse = Schema.Schema.Type<typeof CampaignsResponseSchema>

export const ContactIdentifiersSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['chris@sakari.io'] })),
  firstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Chris'] })),
  id: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Bloggs'] })),
  mobile: Schema.optionalKey(
    Schema.Struct({
      country: Schema.optionalKey(Schema.String),
      number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['123-456-7890'] })),
    }),
  ),
}).annotate({ identifier: 'ContactIdentifiers' })

export type ContactIdentifiers = Schema.Schema.Type<typeof ContactIdentifiersSchema>

export const TagSchema = Schema.Struct({
  tag: Schema.optionalKey(Schema.String),
  visible: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'Tag' })

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const ContactRequestSchema = (() => {
  const M0 = ContactIdentifiersSchema
  const M1 = Schema.Struct({
    attributes: Schema.optionalKey(Schema.Struct({})),
    tags: Schema.optionalKey(Schema.Array(TagSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ContactRequest' })

export type ContactRequest = Schema.Schema.Type<typeof ContactRequestSchema>

export const UpdatedSchema = Schema.Struct({
  at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  by: Schema.optionalKey(
    Schema.Struct({
      firstName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Joe'] })),
      id: Schema.optionalKey(Schema.String),
      lastName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Bloggs'] })),
    }),
  ),
}).annotate({ identifier: 'Updated' })

export type Updated = Schema.Schema.Type<typeof UpdatedSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['CONT-010'] })),
  description: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['Contact has requested no further communication'],
    }),
  ),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ContactSchema = (() => {
  const M0 = ContactRequestSchema
  const M1 = Schema.Struct({
    created: Schema.optionalKey(UpdatedSchema),
    error: Schema.optionalKey(ErrorSchema),
    updated: Schema.optionalKey(UpdatedSchema),
    valid: Schema.optionalKey(Schema.Boolean),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Contact' })

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const ContactResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ContactSchema),
  success: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
}).annotate({ identifier: 'ContactResponse' })

export type ContactResponse = Schema.Schema.Type<typeof ContactResponseSchema>

export const ContactUploadResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      contacts: Schema.optionalKey(
        Schema.Array(ContactSchema).annotate({ description: 'Uploaded contacts' }),
      ),
      errors: Schema.optionalKey(
        Schema.Array(ContactSchema).annotate({ description: 'Contacts that failed validation' }),
      ),
      inserted: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      submitted: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      success: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      updated: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  success: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
}).annotate({ identifier: 'ContactUploadResponse' })

export type ContactUploadResponse = Schema.Schema.Type<typeof ContactUploadResponseSchema>

export const ContactsResponseSchema = (() => {
  const M0 = PaginatedResponseSchema
  const M1 = Schema.Struct({ data: Schema.optionalKey(Schema.Array(ContactSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ContactsResponse' })

export type ContactsResponse = Schema.Schema.Type<typeof ContactsResponseSchema>

export const MessageSchema = Schema.Struct({
  contact: Schema.optionalKey(ContactIdentifiersSchema),
  conversation: Schema.optionalKey(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
  created: Schema.optionalKey(UpdatedSchema),
  error: Schema.optionalKey(ErrorSchema),
  id: Schema.optionalKey(Schema.String),
  media: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        filename: Schema.optionalKey(Schema.String),
        type: Schema.optionalKey(Schema.String),
        url: Schema.optionalKey(Schema.String),
      }),
    ).annotate({ description: 'List of media objects attached to message' }),
  ),
  message: Schema.optionalKey(Schema.String),
  outgoing: Schema.optionalKey(Schema.Boolean),
  phoneNumber: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['+1234567890'] })),
  price: Schema.optionalKey(Schema.Number),
  read: Schema.optionalKey(Schema.Boolean),
  segments: Schema.optionalKey(Schema.Number),
  status: Schema.optionalKey(Schema.String),
  template: Schema.optionalKey(Schema.String),
  updated: Schema.optionalKey(UpdatedSchema),
}).annotate({ identifier: 'Message' })

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const PhoneNumberSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  country: Schema.optionalKey(Schema.String),
  number: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PhoneNumber' })

export type PhoneNumber = Schema.Schema.Type<typeof PhoneNumberSchema>

export const ConversationSchema = Schema.Struct({
  closed: Schema.optionalKey(Schema.Boolean),
  contact: Schema.optionalKey(ContactIdentifiersSchema),
  created: Schema.optionalKey(UpdatedSchema),
  id: Schema.optionalKey(Schema.String),
  lastMessage: Schema.optionalKey(MessageSchema),
  phoneNumber: Schema.optionalKey(PhoneNumberSchema),
  unread: Schema.optionalKey(Schema.Array(Schema.String)),
  updated: Schema.optionalKey(UpdatedSchema),
}).annotate({ identifier: 'Conversation' })

export type Conversation = Schema.Schema.Type<typeof ConversationSchema>

export const ConversationResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ConversationSchema),
  success: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'ConversationResponse' })

export type ConversationResponse = Schema.Schema.Type<typeof ConversationResponseSchema>

export const ConversationsResponseSchema = (() => {
  const M0 = PaginatedResponseSchema
  const M1 = Schema.Struct({ data: Schema.optionalKey(Schema.Array(ConversationSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ConversationsResponse' })

export type ConversationsResponse = Schema.Schema.Type<typeof ConversationsResponseSchema>

export const ErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['CONV-001'] })),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Invalid conversation id'] }),
      ),
    }),
  ),
  success: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    jsonSchemaExamples: [false],
  }),
}).annotate({ identifier: 'ErrorResponse' })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const MessageEventPayloadSchema = Schema.Struct({
  contact: Schema.optionalKey(ContactIdentifiersSchema),
  error: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'MessageEventPayload' })

export type MessageEventPayload = Schema.Schema.Type<typeof MessageEventPayloadSchema>

export const EventSchema = Schema.Struct({
  accountId: Schema.optionalKey(AccountIdSchema),
  data: Schema.optionalKey(Schema.Union([AccountEventPayloadSchema, MessageEventPayloadSchema])),
  eventId: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(EventTypeSchema),
}).annotate({ identifier: 'Event' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const MessageResponseSchema = Schema.Struct({
  data: Schema.optionalKey(MessageSchema),
  success: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'MessageResponse' })

export type MessageResponse = Schema.Schema.Type<typeof MessageResponseSchema>

export const MessagesResponseSchema = (() => {
  const M0 = PaginatedResponseSchema
  const M1 = Schema.Struct({ data: Schema.optionalKey(Schema.Array(MessageSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'MessagesResponse' })

export type MessagesResponse = Schema.Schema.Type<typeof MessagesResponseSchema>

export const SendMessagesRequestSchema = Schema.Struct({
  contacts: Schema.optionalKey(Schema.Array(ContactRequestSchema)),
  conversationStrategy: Schema.optionalKey(Schema.String),
  conversations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of conversation ids to send messages to',
    }),
  ),
  filters: Schema.optionalKey(
    Schema.Struct({
      attributes: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
      tags: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  media: Schema.optionalKey(
    Schema.Array(Schema.Struct({ url: Schema.optionalKey(Schema.String) })).annotate({
      description: 'List of media objects to attach to message',
    }),
  ),
  phoneNumberFilter: Schema.optionalKey(
    Schema.Struct({
      group: Schema.optionalKey(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
    }),
  ),
  template: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['SMS', 'MMS'])),
}).annotate({ identifier: 'SendMessagesRequest' })

export type SendMessagesRequest = Schema.Schema.Type<typeof SendMessagesRequestSchema>

export const SendMessagesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      estimatedPrice: Schema.optionalKey(Schema.Number),
      invalid: Schema.optionalKey(Schema.Array(ContactSchema)),
      jobId: Schema.optionalKey(Schema.String),
      messages: Schema.optionalKey(Schema.Array(MessageSchema)),
      requested: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      valid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
}).annotate({ identifier: 'SendMessagesResponse' })

export type SendMessagesResponse = Schema.Schema.Type<typeof SendMessagesResponseSchema>

export const ShareFileResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      expires: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      link: Schema.optionalKey(Schema.String),
    }),
  ),
  success: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'ShareFileResponse' })

export type ShareFileResponse = Schema.Schema.Type<typeof ShareFileResponseSchema>

export const TemplateRequestSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  template: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['Hi {{{firstName}}}. Grab 20% off today only at ABC Shoes'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['SMS', 'Web']).annotate({ jsonSchemaExamples: ['SMS'] }),
  ),
}).annotate({ identifier: 'TemplateRequest' })

export type TemplateRequest = Schema.Schema.Type<typeof TemplateRequestSchema>

export const TemplateSchema = (() => {
  const M0 = TemplateRequestSchema
  const M1 = Schema.Struct({ id: Schema.optionalKey(Schema.String) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'Template' })

export type Template = Schema.Schema.Type<typeof TemplateSchema>

export const TemplateResponseSchema = Schema.Struct({
  data: Schema.optionalKey(TemplateSchema),
  success: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'TemplateResponse' })

export type TemplateResponse = Schema.Schema.Type<typeof TemplateResponseSchema>

export const TemplatesResponseSchema = (() => {
  const M0 = PaginatedResponseSchema
  const M1 = Schema.Struct({ data: Schema.optionalKey(Schema.Array(TemplateSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TemplatesResponse' })

export type TemplatesResponse = Schema.Schema.Type<typeof TemplatesResponseSchema>

export const TokenRequestSchema = Schema.Struct({
  client_id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['00000000-0000-0000-0000-00000000000'] }),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['00000000-0000-0000-0000-00000000000'] }),
  ),
  grant_type: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['client_credentials'] }),
  ),
}).annotate({ identifier: 'TokenRequest' })

export type TokenRequest = Schema.Schema.Type<typeof TokenRequestSchema>

export const TokenResponseSchema = Schema.Struct({
  access_token: Schema.optionalKey(Schema.String),
  token_type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'TokenResponse' })

export type TokenResponse = Schema.Schema.Type<typeof TokenResponseSchema>

export const WebhookSchema = Schema.Struct({
  eventTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'message-received',
        'message-status',
        'message-sent',
        'conversation-closed',
        'contact-created',
        'contact-updated',
        'contact-removed',
      ]),
    ),
  ),
  url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Webhook' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const WebhookResponseSchema = Schema.Struct({
  data: Schema.optionalKey(WebhookSchema),
  success: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'WebhookResponse' })

export type WebhookResponse = Schema.Schema.Type<typeof WebhookResponseSchema>

export const WebhooksResponseSchema = (() => {
  const M0 = PaginatedResponseSchema
  const M1 = Schema.Struct({ data: Schema.optionalKey(Schema.Array(WebhookSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'WebhooksResponse' })

export type WebhooksResponse = Schema.Schema.Type<typeof WebhooksResponseSchema>

export const AccountIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ContactIdFilterParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ConversationIdFilterParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const EmailParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const EmailFilterParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FirstNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FirstNameFilterParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const LastNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const LastNameFilterParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const LimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(100n),
    ),
  ),
)
export const MobileParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const MobileFilterParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const NameFilterParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OffsetParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
    ),
  ),
)
export const TagsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TagsFilterParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const SakariAuthSecurityScheme = {
  flows: {
    clientCredentials: { scopes: { 'messages:send': 'Send messages' }, tokenUrl: '/oauth2/token' },
  },
  type: 'oauth2',
}

export const ContactRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ContactRequestSchema)) },
  },
  description: 'Pet object that needs to be added to the store',
  required: true,
}
export const ContactsRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ContactRequestSchema))),
    },
  },
  description: 'List of contacts',
  required: true,
}
