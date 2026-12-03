import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const HrefConversationSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({
  description: 'A link towards a conversation included in Conversation API',
  jsonSchemaExamples: [
    'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391',
  ],
})

export type HrefConversation = Schema.Schema.Type<typeof HrefConversationSchema>

export const LinksConversationSchema = Schema.Struct({
  self: Schema.optionalKey(Schema.Struct({ href: Schema.optionalKey(HrefConversationSchema) })),
})

export type LinksConversation = Schema.Schema.Type<typeof LinksConversationSchema>

export const HrefConversationsListSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({
  description: 'A link towards a conversations list included in Conversation API',
  jsonSchemaExamples: ['https://api.nexmo.com/v0.1/conversations?page_size=2&record_index=10&'],
})

export type HrefConversationsList = Schema.Schema.Type<typeof HrefConversationsListSchema>

export const LinksConversationsListSchema = Schema.Struct({
  self: Schema.Struct({ href: HrefConversationsListSchema }),
}).annotate({
  description:
    'A series of links between resources in this API in the http://stateless.co/hal_specification.html.',
})

export type LinksConversationsList = Schema.Schema.Type<typeof LinksConversationsListSchema>

export const ActionSchema = Schema.Literals(['start', 'stop']).annotate({
  description: 'Recording Action',
  jsonSchemaExamples: ['start'],
})

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const LegIdSchema = Schema.String.annotate({
  description: 'The id of the leg. rtc_id and call_id are leg id',
  jsonSchemaExamples: ['a595959595959595995'],
})

export type LegId = Schema.Schema.Type<typeof LegIdSchema>

export const ChannelTypeSchema = Schema.Literals([
  'app',
  'phone',
  'sip',
  'websocket',
  'vbc',
]).annotate({ description: 'Channel type', jsonSchemaExamples: ['phone'] })

export type ChannelType = Schema.Schema.Type<typeof ChannelTypeSchema>

export const ChannelSchema = Schema.Struct({
  from: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        type: Schema.String.annotate({
          description: 'The type of connection. Must be `app`',
          jsonSchemaExamples: ['app'],
        }),
        user: Schema.String.annotate({
          description: 'The username to connect to',
          jsonSchemaExamples: ['jamie'],
        }),
      }).annotate({ description: 'Connect to an App User' }),
      Schema.Struct({
        number: Schema.String.check(
          Schema.isPattern(/\d{7,15}/),
          Schema.makeFilter((input) => [...input].length >= 7, {
            expected: 'a string of at least 7 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 15, {
            expected: 'a string of at most 15 characters',
          }),
        ).annotate({
          description: 'The phone number to connect to',
          jsonSchemaExamples: ['14155550100'],
        }),
        type: Schema.String.annotate({
          description: 'The type of connection. Must be `phone`',
          jsonSchemaExamples: ['phone'],
        }),
      }).annotate({ description: 'Connect to a Phone (PSTN) number' }),
      Schema.Struct({
        type: Schema.String.annotate({
          description: 'The type of connection. Must be `sip`',
          jsonSchemaExamples: ['sip'],
        }),
        uri: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description: 'The SIP URI to connect to',
            jsonSchemaExamples: ['sip:rebekka@sip.example.com'],
          }),
        ),
      }).annotate({ description: 'Connect to a SIP Endpoint' }),
      Schema.Struct({
        'content-type': Schema.Literals(['audio/l16;rate=8000', 'audio/l16;rate=16000']).annotate({
          jsonSchemaExamples: ['audio/l16;rate=16000'],
        }),
        headers: Schema.optionalKey(
          Schema.Struct({
            customer_id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'This is an example header. You can provide any headers you may need',
                jsonSchemaExamples: ['ABC123'],
              }),
            ),
          }).annotate({ description: 'Details of the Websocket you want to connect to' }),
        ),
        type: Schema.String.annotate({
          description: 'The type of connection. Must be `websocket`',
          jsonSchemaExamples: ['websocket'],
        }),
        uri: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['wss://example.com/socket'] }),
        ),
      }).annotate({ description: 'Connect to a Websocket' }),
      Schema.Struct({
        extension: Schema.String.annotate({ jsonSchemaExamples: ['1234'] }),
        type: Schema.String.annotate({
          description: 'The type of connection. Must be `vbc`',
          jsonSchemaExamples: ['vbc'],
        }),
      }).annotate({ description: 'Connect to a VBC extension' }),
    ]),
  ),
  leg_id: Schema.optionalKey(LegIdSchema),
  leg_ids: Schema.optionalKey(
    Schema.Array(Schema.Struct({ leg_id: Schema.optionalKey(LegIdSchema) })).annotate({
      description:
        'Leg ids associated with this Channel. The first item in the array represents the main active Leg. The second item, if exists, represents a screen-share Leg.',
    }),
  ),
  to: Schema.optionalKey(
    Schema.Union([
      Schema.Unknown,
      Schema.Struct({
        dtmfAnswer: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Provide [DTMF digits](https://developer.nexmo.com/voice/voice-api/guides/dtmf) to send when the call is answered',
            jsonSchemaExamples: ['p*123#'],
          }),
        ),
        number: Schema.Unknown,
        type: Schema.String.annotate({
          description: 'The type of connection. Must be `phone`',
          jsonSchemaExamples: ['phone'],
        }),
      }).annotate({ description: 'Connect to a Phone (PSTN) number' }),
      Schema.Unknown,
      Schema.Unknown,
      Schema.Unknown,
    ]),
  ),
  type: Schema.optionalKey(ChannelTypeSchema),
}).annotate({
  description:
    'A user who joins a conversation as a member can have one channel per membership type. Channels can be `app`, `phone`, `sip`, `websocket`, or `vbc`',
})

export type Channel = Schema.Schema.Type<typeof ChannelSchema>

export const ChannelNumberSchema = Schema.String.annotate({
  description: 'this can be a phone number or a random string',
  jsonSchemaExamples: ['a447700900585'],
})

export type ChannelNumber = Schema.Schema.Type<typeof ChannelNumberSchema>

export const ConversationIdSchema = Schema.String.annotate({
  description: 'The unique identifier for this conversation',
  jsonSchemaExamples: ['CON-63f61863-4a51-4f6b-86e1-46edebio0391'],
})

export type ConversationId = Schema.Schema.Type<typeof ConversationIdSchema>

export const ConversationPropertiesSchema = Schema.Struct({
  ttl: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Time to leave. After how many seconds an empty conversation is deleted.',
      jsonSchemaExamples: [60],
    }),
  ),
}).annotate({ description: 'Conversation properties' })

export type ConversationProperties = Schema.Schema.Type<typeof ConversationPropertiesSchema>

export const DisplayNameSchema = Schema.String.annotate({
  description: 'The display name for the conversation. It does not have to be unique',
  jsonSchemaExamples: ['Customer Chat'],
})

export type DisplayName = Schema.Schema.Type<typeof DisplayNameSchema>

export const DisplayNameUserSchema = Schema.String.annotate({
  description: 'A string to be displayed as user name. It does not need to be unique',
  jsonSchemaExamples: ['My User Name'],
})

export type DisplayNameUser = Schema.Schema.Type<typeof DisplayNameUserSchema>

export const EventBodySchema = Schema.Struct({}).annotate({
  description: 'Event Body',
  jsonSchemaExamples: [{ text: 'My Text' }],
})

export type EventBody = Schema.Schema.Type<typeof EventBodySchema>

export const EventIdSchema = Schema.String.annotate({
  description: 'Event id. This is a progressive integer',
  jsonSchemaExamples: ['5'],
})

export type EventId = Schema.Schema.Type<typeof EventIdSchema>

export const EventMethodSchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('POST')),
).annotate({
  description: 'The HTTP method used to send event information to event_url.',
  jsonSchemaExamples: ['POST'],
})

export type EventMethod = Schema.Schema.Type<typeof EventMethodSchema>

export const MemberIdSchema = Schema.String.annotate({
  description: 'Member ID',
  jsonSchemaExamples: ['MEM-63f61863-4a51-4f6b-86e1-46edebio0391'],
})

export type MemberId = Schema.Schema.Type<typeof MemberIdSchema>

export const HrefEventSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({
  description: 'A link towards a conversation event included in Conversation API',
  jsonSchemaExamples: [
    'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391/events/1',
  ],
})

export type HrefEvent = Schema.Schema.Type<typeof HrefEventSchema>

export const MemberStateSchema = Schema.Literals(['invited', 'joined', 'left', 'unknown']).annotate(
  {
    description:
      'The state that the member is in. Possible values are `invited`, `joined`, `left`, or `unknown`',
    jsonSchemaExamples: ['invited'],
  },
)

export type MemberState = Schema.Schema.Type<typeof MemberStateSchema>

export const TimestampCreatedSchema = Schema.String.annotate({
  description: 'Time of creation',
  jsonSchemaExamples: ['2020-01-01T14:00:00.00Z'],
})

export type TimestampCreated = Schema.Schema.Type<typeof TimestampCreatedSchema>

export const EventTypeSchema = Schema.String.annotate({
  description: 'Event type',
  jsonSchemaExamples: ['text'],
})

export type EventType = Schema.Schema.Type<typeof EventTypeSchema>

export const EventRetrievedSchema = Schema.Struct({
  body: EventBodySchema,
  from: Schema.optionalKey(MemberIdSchema),
  href: HrefEventSchema,
  id: EventIdSchema,
  state: Schema.optionalKey(MemberStateSchema),
  timestamp: TimestampCreatedSchema,
  to: Schema.optionalKey(MemberIdSchema),
  type: EventTypeSchema,
}).annotate({ description: 'Retrieve Events Response Payload Object Item' })

export type EventRetrieved = Schema.Schema.Type<typeof EventRetrievedSchema>

export const EventUrlSchema = Schema.Array(
  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
).annotate({
  description: 'The webhook endpoint where recording progress events are sent to.',
  jsonSchemaExamples: [['https://example.com/event']],
})

export type EventUrl = Schema.Schema.Type<typeof EventUrlSchema>

export const FormatSchema = Schema.Literals(['mp3', 'wav'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('mp3')))
  .annotate({
    description: 'Record the Conversation in a specific format.',
    jsonSchemaExamples: ['mp3'],
  })

export type Format = Schema.Schema.Type<typeof FormatSchema>

export const HrefSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({
  description: 'A link towards a resources included in Conversation API',
  jsonSchemaExamples: [
    'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391',
  ],
})

export type Href = Schema.Schema.Type<typeof HrefSchema>

export const HrefMemberSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({
  description: 'A link towards a member included in Conversation API',
  jsonSchemaExamples: [
    'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391/members/MEM-63f61863-4a51-4f6b-86e1-46edebio0391',
  ],
})

export type HrefMember = Schema.Schema.Type<typeof HrefMemberSchema>

export const HrefRtcSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({
  description: 'A link towards a rtc (leg) included in Conversation API',
  jsonSchemaExamples: [
    'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391/rtc/7777777777777',
  ],
})

export type HrefRtc = Schema.Schema.Type<typeof HrefRtcSchema>

export const HrefUserSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({
  description: 'A link towards a user included in Conversation API',
  jsonSchemaExamples: ['https://api.nexmo.com/v0.1/users/USR-63f61863-4a51-4f6b-86e1-46edebio0391'],
})

export type HrefUser = Schema.Schema.Type<typeof HrefUserSchema>

export const ImageUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({
  description: "A link to an image for conversations' and users' avatars",
  jsonSchemaExamples: ['https://example.com/image.png'],
})

export type ImageUrl = Schema.Schema.Type<typeof ImageUrlSchema>

export const UserIdSchema = Schema.String.annotate({
  description: 'User ID',
  jsonSchemaExamples: ['USR-63f61863-4a51-4f6b-86e1-46edebio0391'],
})

export type UserId = Schema.Schema.Type<typeof UserIdSchema>

export const InitiatorSchema = Schema.Struct({
  joined: Schema.optionalKey(
    Schema.Struct({
      isSystem: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            '`true` if the user was invited by an admin JWT. `user_id` and `member_id` will not exist if `true`',
        }),
      ),
      member_id: Schema.optionalKey(MemberIdSchema),
      user_id: Schema.optionalKey(UserIdSchema),
    }),
  ),
})

export type Initiator = Schema.Schema.Type<typeof InitiatorSchema>

export const KnockerIdSchema = Schema.String.annotate({
  description: 'Knocker ID. A knocker is a pre-member of a conversation who does not exist yet',
  jsonSchemaExamples: ['a972836a-450f-35fa-156c-52a2ab5b7d25'],
})

export type KnockerId = Schema.Schema.Type<typeof KnockerIdSchema>

export const LegStateSchema = Schema.Literal('terminated').annotate({
  description: 'Leg Status',
  jsonSchemaExamples: ['terminated'],
})

export type LegState = Schema.Schema.Type<typeof LegStateSchema>

export const MediaSchema = Schema.Struct({}).annotate({
  description: 'Media Object',
  jsonSchemaExamples: [{ audio_settings: { earmuffed: false, enabled: false, muted: false } }],
})

export type Media = Schema.Schema.Type<typeof MediaSchema>

export const MemberActionSchema = Schema.Literals(['invite', 'join']).annotate({
  description: 'Invite or join a member to a conversation',
  jsonSchemaExamples: ['join'],
})

export type MemberAction = Schema.Schema.Type<typeof MemberActionSchema>

export const MemberIdInvitingSchema = Schema.String.annotate({
  description: 'Member ID of the member that sends the invitation',
  jsonSchemaExamples: ['MEM-63f61863-4a51-4f6b-86e1-46edebio0391'],
})

export type MemberIdInviting = Schema.Schema.Type<typeof MemberIdInvitingSchema>

export const NameSchema = Schema.String.annotate({
  description: 'Unique name',
  jsonSchemaExamples: ['my_unique_name'],
})

export type Name = Schema.Schema.Type<typeof NameSchema>

export const NameConversationSchema = Schema.String.annotate({
  description: 'Unique name for a conversation',
  jsonSchemaExamples: ['customer_chat'],
})

export type NameConversation = Schema.Schema.Type<typeof NameConversationSchema>

export const NameUserSchema = Schema.String.annotate({
  description: 'Unique name for a user',
  jsonSchemaExamples: ['my_user_name'],
})

export type NameUser = Schema.Schema.Type<typeof NameUserSchema>

export const PageSizeSchema = Schema.Number.check(
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(100),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
  .annotate({
    description: 'The amount of records returned in this response',
    jsonSchemaExamples: [50],
  })

export type PageSize = Schema.Schema.Type<typeof PageSizeSchema>

export const RecordIndexSchema = Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
  .annotate({
    description:
      'Return `page_size` amount of conversations from this index in the response. That is, if your request returns 300 conversations, set `record_index` to 5 in order to return conversations 50 to 59. The default value is 0. That is, the first `page_size` calls.',
    jsonSchemaExamples: [0],
  })

export type RecordIndex = Schema.Schema.Type<typeof RecordIndexSchema>

export const SplitSchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('conversation')),
).annotate({
  description: 'Record the sent and received audio in separate channels of a stereo recording',
  jsonSchemaExamples: ['conversation'],
})

export type Split = Schema.Schema.Type<typeof SplitSchema>

export const TimestampSchema = Schema.String.annotate({
  description: 'Timestamp',
  jsonSchemaExamples: ['2020-01-01T14:00:00.00Z'],
})

export type Timestamp = Schema.Schema.Type<typeof TimestampSchema>

export const TimestampDestroyedSchema = Schema.String.annotate({
  description: 'Time of last update',
  jsonSchemaExamples: ['2020-01-01T14:20:00.00Z'],
})

export type TimestampDestroyed = Schema.Schema.Type<typeof TimestampDestroyedSchema>

export const TimestampLegEndTimeSchema = Schema.String.annotate({
  description: 'Time of leg end',
  jsonSchemaExamples: ['2020-01-01T14:00:00.00Z'],
})

export type TimestampLegEndTime = Schema.Schema.Type<typeof TimestampLegEndTimeSchema>

export const TimestampLegStartTimeSchema = Schema.String.annotate({
  description: 'Time of leg start',
  jsonSchemaExamples: ['2020-01-01T14:00:00.00Z'],
})

export type TimestampLegStartTime = Schema.Schema.Type<typeof TimestampLegStartTimeSchema>

export const TimestampObjLegSchema = Schema.Struct({
  end: Schema.optionalKey(TimestampSchema),
  request: Schema.optionalKey(TimestampSchema),
  start: Schema.optionalKey(TimestampCreatedSchema),
})

export type TimestampObjLeg = Schema.Schema.Type<typeof TimestampObjLegSchema>

export const TimestampUpdatedSchema = Schema.String.annotate({
  description: 'Time of last update',
  jsonSchemaExamples: ['2020-01-01T14:05:00.00Z'],
})

export type TimestampUpdated = Schema.Schema.Type<typeof TimestampUpdatedSchema>

export const TimestampResConversationSchema = Schema.Struct({
  created: Schema.optionalKey(TimestampCreatedSchema),
  destroyed: Schema.optionalKey(TimestampDestroyedSchema),
  updated: Schema.optionalKey(TimestampUpdatedSchema),
})

export type TimestampResConversation = Schema.Schema.Type<typeof TimestampResConversationSchema>

export const TimestampResEventSchema = Schema.String.annotate({
  description: 'Time of event creation',
  jsonSchemaExamples: ['2020-01-01T14:00:00.00Z'],
})

export type TimestampResEvent = Schema.Schema.Type<typeof TimestampResEventSchema>

export const TimestampResMemberSchema = Schema.Struct({
  invited: Schema.optionalKey(TimestampSchema),
  joined: Schema.optionalKey(TimestampSchema),
  left: Schema.optionalKey(TimestampSchema),
})

export type TimestampResMember = Schema.Schema.Type<typeof TimestampResMemberSchema>

export const UserIdOrUserNameSchema = Schema.String.annotate({
  description: 'user name or user id of the inviter',
  jsonSchemaExamples: ['someone_else_user_name'],
})

export type UserIdOrUserName = Schema.Schema.Type<typeof UserIdOrUserNameSchema>

export const ConversationIdParamsSchema = Schema.String
export const DateEndParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['2018-01-01 12:00:00'],
})
export const DateStartParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['2018-01-01 10:00:00'],
})
export const EventIdParamsSchema = Schema.String
export const LegIdParamsSchema = Schema.String
export const MemberIdParamsSchema = Schema.String
export const OrderParamsSchema = Schema.Literals(['asc', 'desc', 'ASC', 'DESC']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('asc')),
)
export const PageSizeParamsSchema = PageSizeSchema
export const RecordIndexParamsSchema = RecordIndexSchema
export const UserIdParamsSchema = Schema.String

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const ConversationRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        display_name: Schema.optionalKey(DisplayNameSchema),
        image_url: Schema.optionalKey(ImageUrlSchema),
        name: Schema.optionalKey(NameConversationSchema),
        properties: Schema.optionalKey(ConversationPropertiesSchema),
      }),
    },
  },
  description: 'Conversation Request Payload Object',
}
export const EmptyBodyRequestBody = {
  content: {
    'application/json': { schema: Schema.Struct({}).annotate({ jsonSchemaExamples: [{}] }) },
  },
  description: 'Conversation Request Payload Object',
  required: true,
}
export const RecordConversationRequestBody = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        action: ActionSchema,
        event_method: Schema.optionalKey(EventMethodSchema),
        event_url: Schema.optionalKey(EventUrlSchema),
        format: Schema.optionalKey(FormatSchema),
        split: Schema.optionalKey(SplitSchema),
      }),
    },
  },
  description: 'Record Conversation Request Payload Object',
}

export const ConversationLiteResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({ href: HrefConversationSchema, id: ConversationIdSchema }),
    },
  },
  description: 'Create / Update Conversation Response Payload Object',
}
export const SuccessEmptyJSONResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({}).annotate({
        description: 'Empty JSON payload',
        jsonSchemaExamples: [{}],
      }),
    },
  },
  description: 'Success response with empty JSON',
}

export const getConversationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      date_start: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2018-01-01 10:00:00'] }),
      ),
      date_end: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2018-01-01 12:00:00'] }),
      ),
      page_size: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({
          description: 'The amount of records returned in this response',
          jsonSchemaExamples: [50],
        }),
      record_index: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'Return `page_size` amount of conversations from this index in the response. That is, if your request returns 300 conversations, set `record_index` to 5 in order to return conversations 50 to 59. The default value is 0. That is, the first `page_size` calls.',
          jsonSchemaExamples: [0],
        }),
      order: Schema.Literals(['asc', 'desc', 'ASC', 'DESC']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('asc')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _embedded: Schema.Struct({
        conversations: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              _links: Schema.optionalKey(
                Schema.Struct({
                  self: Schema.optionalKey(
                    Schema.Struct({ href: Schema.optionalKey(HrefConversationSchema) }),
                  ),
                }),
              ),
              name: NameConversationSchema,
              uuid: ConversationIdSchema,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(Schema.makeFilter((input) => ['href'].every((key) => key in input))),
        ),
      }).annotate({
        description:
          'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
      }),
      _links: LinksConversationsListSchema,
      count: Schema.Number.annotate({
        description: 'The total number of records returned by your request.',
        jsonSchemaExamples: ['100'],
      }),
      page_size: PageSizeSchema,
      record_index: RecordIndexSchema,
    }),
  ),
})

export const postConversationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      display_name: Schema.optionalKey(DisplayNameSchema),
      image_url: Schema.optionalKey(ImageUrlSchema),
      name: Schema.optionalKey(NameConversationSchema),
      properties: Schema.optionalKey(ConversationPropertiesSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ href: HrefConversationSchema, id: ConversationIdSchema }),
  ),
})

export const getConversationsConversationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _links: Schema.optionalKey(LinksConversationSchema),
      api_key: Schema.optionalKey(
        Schema.String.annotate({ description: 'The API key for your account' }),
      ),
      display_name: Schema.optionalKey(DisplayNameSchema),
      members: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            channel: Schema.optionalKey(ChannelSchema),
            initiator: Schema.optionalKey(InitiatorSchema),
            member_id: Schema.optionalKey(MemberIdSchema),
            name: Schema.optionalKey(NameUserSchema),
            state: Schema.optionalKey(MemberStateSchema),
            timestamp: Schema.optionalKey(TimestampResMemberSchema),
            user_id: Schema.optionalKey(UserIdSchema),
          }),
        ).annotate({ description: 'Users associated to this conversation as members' }),
      ),
      name: Schema.optionalKey(NameConversationSchema),
      numbers: Schema.optionalKey(Schema.Struct({})),
      properties: Schema.optionalKey(
        Schema.Struct({
          video: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
      sequence_number: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The last Event ID in this conversation. This ID can be used to [retrieve a specific event](#getEvent)',
          jsonSchemaExamples: ['1'],
        }),
      ),
      timestamp: Schema.optionalKey(TimestampResConversationSchema),
      uuid: ConversationIdSchema,
    }).annotate({ description: 'Conversation Object' }),
  ),
})

export const putConversationsConversationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      display_name: Schema.optionalKey(DisplayNameSchema),
      image_url: Schema.optionalKey(ImageUrlSchema),
      name: Schema.optionalKey(NameConversationSchema),
      properties: Schema.optionalKey(ConversationPropertiesSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ href: HrefConversationSchema, id: ConversationIdSchema }),
  ),
})

export const deleteConversationsConversationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'Empty JSON payload', jsonSchemaExamples: [{}] }),
  ),
})

export const getConversationsConversationIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(EventRetrievedSchema)),
})

export const postConversationsConversationIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      body: Schema.optionalKey(EventBodySchema),
      from: MemberIdSchema,
      to: Schema.optionalKey(MemberIdSchema),
      type: EventTypeSchema,
    }).annotate({ description: 'Create New Event Request Payload Object' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      href: Schema.optionalKey(HrefEventSchema),
      id: Schema.optionalKey(EventIdSchema),
      timestamp: Schema.optionalKey(TimestampResEventSchema),
    }).annotate({ description: 'Create New Event Response Payload Object' }),
  ),
})

export const getConversationsConversationIdEventsEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ conversation_id: Schema.String, event_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(EventRetrievedSchema),
})

export const deleteConversationsConversationIdEventsEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ conversation_id: Schema.String, event_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'Empty JSON payload', jsonSchemaExamples: [{}] }),
  ),
})

export const getConversationsConversationIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        name: NameUserSchema,
        state: MemberStateSchema,
        user_id: UserIdSchema,
        user_name: NameUserSchema,
      }),
    ),
  ),
})

export const postConversationsConversationIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.optionalKey(MemberActionSchema),
      channel: ChannelSchema,
      knocking_id: Schema.optionalKey(KnockerIdSchema),
      media: Schema.optionalKey(MediaSchema),
      member_id: Schema.optionalKey(MemberIdSchema),
      member_id_inviting: Schema.optionalKey(MemberIdInvitingSchema),
      user_id: UserIdSchema,
    }).annotate({ description: 'Create a Member in invite state ' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: Schema.optionalKey(ChannelSchema),
      href: Schema.optionalKey(HrefMemberSchema),
      id: Schema.optionalKey(MemberIdSchema),
      initiator: Schema.optionalKey(InitiatorSchema),
      state: Schema.optionalKey(MemberStateSchema),
      timestamp: Schema.optionalKey(TimestampResMemberSchema),
      user_id: Schema.optionalKey(UserIdSchema),
    }),
  ),
})

export const getConversationsConversationIdMembersMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ conversation_id: Schema.String, member_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      href: Schema.optionalKey(HrefMemberSchema),
      id: Schema.optionalKey(MemberIdSchema),
    }),
  ),
})

export const putConversationsConversationIdMembersMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ conversation_id: Schema.String, member_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.optionalKey(MemberActionSchema),
      channel: Schema.optionalKey(ChannelSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      href: Schema.optionalKey(HrefMemberSchema),
      id: Schema.optionalKey(MemberIdSchema),
    }),
  ),
})

export const deleteConversationsConversationIdMembersMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ conversation_id: Schema.String, member_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'Empty JSON payload', jsonSchemaExamples: [{}] }),
  ),
})

export const putConversationsConversationIdRecordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: ActionSchema,
      event_method: Schema.optionalKey(EventMethodSchema),
      event_url: Schema.optionalKey(EventUrlSchema),
      format: Schema.optionalKey(FormatSchema),
      split: Schema.optionalKey(SplitSchema),
    }),
  ),
})

export const getLegsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _embedded: Schema.Struct({
        legs: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              _embedded: Schema.optionalKey(Schema.Struct({})),
              _links: Schema.optionalKey(Schema.Struct({})),
              conversation_uuid: Schema.optionalKey(ConversationIdSchema),
              from: Schema.optionalKey(Schema.Struct({})),
              start_end: Schema.optionalKey(TimestampLegEndTimeSchema),
              start_time: Schema.optionalKey(TimestampLegStartTimeSchema),
              state: Schema.optionalKey(LegStateSchema),
              to: Schema.optionalKey(Schema.Struct({})),
              type: Schema.optionalKey(ChannelTypeSchema),
              uuid: LegIdSchema,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(Schema.makeFilter((input) => ['name', 'href'].every((key) => key in input))),
        ),
      }).annotate({
        description:
          'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
      }),
      _links: Schema.Struct({ self: Schema.Struct({ href: Schema.optionalKey(Schema.String) }) }),
      count: Schema.Number.annotate({
        description: 'The total number of records returned by your request.',
        jsonSchemaExamples: ['100'],
      }),
      page_size: PageSizeSchema,
      record_index: RecordIndexSchema,
    }).annotate({
      description: 'List Legs Response Payload Object',
      jsonSchemaExamples: [
        {
          _embedded: {
            legs: [
              {
                _links: {
                  self: {
                    href: 'https://api.nexmo.com/v0.1/legs/2a71f8a1-b6f1-42b3-9eef-c69729e17513',
                  },
                },
                conversation_uuid: 'CON-511d076b-9d39-498c-baa7-b7a4bfbd6e32',
                end_time: '',
                from: { type: 'app' },
                rtc: {
                  session_id: 'SES-84ebef0d-321a-47e6-8446-f4fcc5ca74b9',
                  state: 'terminated',
                },
                start_time: '',
                status: 'completed',
                to: { type: 'app' },
                type: 'app',
                uuid: '2a71f8a1-b6f1-42b3-9eef-c69729e17513',
              },
            ],
          },
          _links: { self: { href: 'https://api.nexmo.com/v0.1/legs' } },
          count: 1,
          page_size: 10,
          record_index: 0,
        },
      ],
    }),
  ),
})

export const deleteLegsLegIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ leg_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'Empty JSON payload', jsonSchemaExamples: [{}] }),
  ),
})

export const getUsersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        href: Schema.optionalKey(HrefUserSchema),
        id: Schema.optionalKey(UserIdSchema),
        name: Schema.optionalKey(NameUserSchema),
      }),
    ),
  ),
})

export const postUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      display_name: Schema.optionalKey(DisplayNameUserSchema),
      image_url: Schema.optionalKey(ImageUrlSchema),
      name: Schema.optionalKey(NameUserSchema),
    }).annotate({ description: 'Create a Member in invite state ' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      href: Schema.optionalKey(HrefUserSchema),
      id: Schema.optionalKey(UserIdSchema),
    }),
  ),
})

export const getUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      href: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'https://api.nexmo.com/v0.1/users/USR-63f61863-4a51-4f6b-86e1-46edebio0391',
          ],
        }),
      ),
      id: Schema.optionalKey(UserIdSchema),
      name: Schema.optionalKey(NameUserSchema),
    }),
  ),
})

export const putUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      channels: Schema.optionalKey(ChannelSchema),
      display_name: Schema.optionalKey(DisplayNameUserSchema),
      image_url: Schema.optionalKey(ImageUrlSchema),
      name: Schema.optionalKey(NameUserSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      href: Schema.optionalKey(HrefUserSchema),
      id: Schema.optionalKey(UserIdSchema),
    }),
  ),
})

export const deleteUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'Empty JSON payload', jsonSchemaExamples: [{}] }),
  ),
})

export const getUsersUserIdConversationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        display_name: Schema.optionalKey(DisplayNameSchema),
        href: Schema.optionalKey(HrefSchema),
        id: Schema.optionalKey(ConversationIdSchema),
        image_url: Schema.optionalKey(ImageUrlSchema),
        member_id: Schema.optionalKey(MemberIdSchema),
        name: Schema.optionalKey(NameConversationSchema),
        sequence_number: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              "the id of the last event of the conversation (event's id is an incremental number",
            jsonSchemaExamples: ['123'],
          }),
        ),
        state: Schema.optionalKey(MemberStateSchema),
        timestamp: Schema.optionalKey(
          Schema.Struct({ created: Schema.optionalKey(TimestampSchema) }),
        ),
      }),
    ),
  ),
})
