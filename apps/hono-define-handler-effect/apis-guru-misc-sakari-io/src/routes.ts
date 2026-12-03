import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const AccountIdSchema = Schema.String

export type AccountId = Schema.Schema.Type<typeof AccountIdSchema>

export const EventTypeSchema = Schema.Literals([
  'account',
  'messageStatus',
  'messageIncoming',
]).annotate({ jsonSchemaExamples: ['message'] })

export type EventType = Schema.Schema.Type<typeof EventTypeSchema>

export const AccountEventSchema = Schema.Struct({
  accountId: Schema.optionalKey(AccountIdSchema),
  type: Schema.optionalKey(EventTypeSchema),
})

export type AccountEvent = Schema.Schema.Type<typeof AccountEventSchema>

export const AccountEventPayloadSchema = Schema.Struct({
  balance: Schema.optionalKey(Schema.Number),
})

export type AccountEventPayload = Schema.Schema.Type<typeof AccountEventPayloadSchema>

export const AttributeFilterSchema = Schema.Struct({
  comparator: Schema.optionalKey(Schema.Literals(['=', '<', '<=', '>', '>=', '!='])),
  name: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type AttributeFilter = Schema.Schema.Type<typeof AttributeFilterSchema>

export const CampaignSchema = Schema.Struct({ id: Schema.optionalKey(Schema.String) })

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
})

export type CampaignRequest = Schema.Schema.Type<typeof CampaignRequestSchema>

export const CampaignResponseSchema = Schema.Struct({
  data: Schema.optionalKey(CampaignSchema),
  success: Schema.optionalKey(Schema.Boolean),
})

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
})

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
})()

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
})

export type ContactIdentifiers = Schema.Schema.Type<typeof ContactIdentifiersSchema>

export const TagSchema = Schema.Struct({
  tag: Schema.optionalKey(Schema.String),
  visible: Schema.optionalKey(Schema.Boolean),
})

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
})()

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
})

export type Updated = Schema.Schema.Type<typeof UpdatedSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['CONT-010'] })),
  description: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['Contact has requested no further communication'],
    }),
  ),
})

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
})()

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const ContactResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ContactSchema),
  success: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
})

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
})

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
})()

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
})

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const PhoneNumberSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  country: Schema.optionalKey(Schema.String),
  number: Schema.optionalKey(Schema.String),
})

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
})

export type Conversation = Schema.Schema.Type<typeof ConversationSchema>

export const ConversationResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ConversationSchema),
  success: Schema.optionalKey(Schema.Boolean),
})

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
})()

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
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const MessageEventPayloadSchema = Schema.Struct({
  contact: Schema.optionalKey(ContactIdentifiersSchema),
  error: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
})

export type MessageEventPayload = Schema.Schema.Type<typeof MessageEventPayloadSchema>

export const EventSchema = Schema.Struct({
  accountId: Schema.optionalKey(AccountIdSchema),
  data: Schema.optionalKey(Schema.Union([AccountEventPayloadSchema, MessageEventPayloadSchema])),
  eventId: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(EventTypeSchema),
})

export type Event = Schema.Schema.Type<typeof EventSchema>

export const MessageResponseSchema = Schema.Struct({
  data: Schema.optionalKey(MessageSchema),
  success: Schema.optionalKey(Schema.Boolean),
})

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
})()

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
})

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
})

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
})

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
})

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
})()

export type Template = Schema.Schema.Type<typeof TemplateSchema>

export const TemplateResponseSchema = Schema.Struct({
  data: Schema.optionalKey(TemplateSchema),
  success: Schema.optionalKey(Schema.Boolean),
})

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
})()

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
})

export type TokenRequest = Schema.Schema.Type<typeof TokenRequestSchema>

export const TokenResponseSchema = Schema.Struct({
  access_token: Schema.optionalKey(Schema.String),
  token_type: Schema.optionalKey(Schema.String),
})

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
})

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const WebhookResponseSchema = Schema.Struct({
  data: Schema.optionalKey(WebhookSchema),
  success: Schema.optionalKey(Schema.Boolean),
})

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
})()

export type WebhooksResponse = Schema.Schema.Type<typeof WebhooksResponseSchema>

export const AccountIdParamsSchema = Schema.String
export const ContactIdFilterParamsSchema = Schema.String
export const ConversationIdFilterParamsSchema = Schema.String
export const EmailParamsSchema = Schema.String
export const EmailFilterParamsSchema = Schema.String
export const FirstNameParamsSchema = Schema.String
export const FirstNameFilterParamsSchema = Schema.String
export const LastNameParamsSchema = Schema.String
export const LastNameFilterParamsSchema = Schema.String
export const LimitParamsSchema = Schema.BigIntFromString.check(
  Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
  Schema.isGreaterThanOrEqualToBigInt(1n),
  Schema.isLessThanOrEqualToBigInt(100n),
)
export const MobileParamsSchema = Schema.String
export const MobileFilterParamsSchema = Schema.String
export const NameFilterParamsSchema = Schema.String
export const OffsetParamsSchema = Schema.BigIntFromString.check(
  Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
  Schema.isGreaterThanOrEqualToBigInt(0n),
)
export const TagsParamsSchema = Schema.String
export const TagsFilterParamsSchema = Schema.String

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
  content: { 'application/json': { schema: Schema.Array(ContactRequestSchema) } },
  description: 'List of contacts',
  required: true,
}

export const postOauth2TokenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TokenRequestSchema),
  response: Schema.toStandardSchemaV1(TokenResponseSchema),
})

export const getV1AccountsAccountIdCampaignsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(100n),
        ),
      ),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CampaignsResponseSchema),
})

export const postV1AccountsAccountIdCampaignsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  json: Schema.toStandardSchemaV1(CampaignRequestSchema),
  response: Schema.toStandardSchemaV1(CampaignResponseSchema),
})

export const getV1AccountsAccountIdCampaignsCampaignIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, campaignId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CampaignResponseSchema),
})

export const putV1AccountsAccountIdCampaignsCampaignIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, campaignId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CampaignResponseSchema),
})

export const deleteV1AccountsAccountIdCampaignsCampaignIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, campaignId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getV1AccountsAccountIdContactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(100n),
        ),
      ),
      firstName: Schema.optionalKey(Schema.String),
      lastName: Schema.optionalKey(Schema.String),
      mobile: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContactsResponseSchema),
})

export const postV1AccountsAccountIdContactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      mergeStrategy: Schema.optionalKey(Schema.Literals(['append', 'core', 'remove'])),
    }),
  ),
  json: Schema.toStandardSchemaV1(ContactRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([ContactsResponseSchema, ContactUploadResponseSchema]),
  ),
})

export const getV1AccountsAccountIdContactsContactIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, contactId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ContactResponseSchema),
})

export const putV1AccountsAccountIdContactsContactIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, contactId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ContactResponseSchema),
})

export const deleteV1AccountsAccountIdContactsContactIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, contactId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getV1AccountsAccountIdConversationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(100n),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConversationsResponseSchema),
})

export const getV1AccountsAccountIdConversationsConversationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, conversationId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ConversationResponseSchema),
})

export const putV1AccountsAccountIdConversationsConversationIdCloseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, conversationId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ConversationResponseSchema),
})

export const getV1AccountsAccountIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(100n),
        ),
      ),
      contactId: Schema.optionalKey(Schema.String),
      conversationId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(MessagesResponseSchema),
})

export const postV1AccountsAccountIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  json: Schema.toStandardSchemaV1(SendMessagesRequestSchema),
  response: Schema.toStandardSchemaV1(SendMessagesResponseSchema),
})

export const getV1AccountsAccountIdMessagesMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, messageId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(MessageResponseSchema),
})

export const getV1AccountsAccountIdTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(100n),
        ),
      ),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TemplatesResponseSchema),
})

export const postV1AccountsAccountIdTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  json: Schema.toStandardSchemaV1(TemplateRequestSchema),
  response: Schema.toStandardSchemaV1(TemplatesResponseSchema),
})

export const getV1AccountsAccountIdTemplatesTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TemplateResponseSchema),
})

export const putV1AccountsAccountIdTemplatesTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TemplateResponseSchema),
})

export const deleteV1AccountsAccountIdTemplatesTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getV1AccountsAccountIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  response: Schema.toStandardSchemaV1(WebhooksResponseSchema),
})

export const postV1AccountsAccountIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        eventTypes: Schema.optionalKey(
          Schema.Array(
            Schema.Literals([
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
        url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            jsonSchemaExamples: ['https://myserver.com/send/callback/here'],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(Schema.makeFilter((input) => ['callbackUrl'].every((key) => key in input))),
  ),
  response: Schema.toStandardSchemaV1(WebhookResponseSchema),
})

export const deleteV1AccountsAccountIdWebhooksUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, url: Schema.String })),
})

export const postV1ToolsSharefileHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ media: Schema.optionalKey(Schema.instanceOf(File)) }),
  ),
  response: Schema.toStandardSchemaV1(ShareFileResponseSchema),
})
