import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const HrefConversationSchema = Type.String({
  ref: 'href_conversation',
  description: 'A link towards a conversation included in Conversation API',
  examples: ['https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391'],
})

export type HrefConversation = Static<typeof HrefConversationSchema>

export const LinksConversationSchema = Type.Object(
  { self: Type.Optional(Type.Object({ href: Type.Optional(HrefConversationSchema) })) },
  { ref: '_links_conversation' },
)

export type LinksConversation = Static<typeof LinksConversationSchema>

export const HrefConversationsListSchema = Type.String({
  ref: 'href_conversations_list',
  description: 'A link towards a conversations list included in Conversation API',
  examples: ['https://api.nexmo.com/v0.1/conversations?page_size=2&record_index=10&'],
})

export type HrefConversationsList = Static<typeof HrefConversationsListSchema>

export const LinksConversationsListSchema = Type.Object(
  { self: Type.Object({ href: HrefConversationsListSchema }) },
  {
    ref: '_links_conversations_list',
    description:
      'A series of links between resources in this API in the http://stateless.co/hal_specification.html.',
  },
)

export type LinksConversationsList = Static<typeof LinksConversationsListSchema>

export const ActionSchema = Type.Union([Type.Literal('start'), Type.Literal('stop')], {
  ref: 'action',
  description: 'Recording Action',
  examples: ['start'],
})

export type Action = Static<typeof ActionSchema>

export const LegIdSchema = Type.String({
  ref: 'leg_id',
  description: 'The id of the leg. rtc_id and call_id are leg id',
  examples: ['a595959595959595995'],
})

export type LegId = Static<typeof LegIdSchema>

export const ChannelTypeSchema = Type.Union(
  [
    Type.Literal('app'),
    Type.Literal('phone'),
    Type.Literal('sip'),
    Type.Literal('websocket'),
    Type.Literal('vbc'),
  ],
  { ref: 'channel_type', description: 'Channel type', examples: ['phone'] },
)

export type ChannelType = Static<typeof ChannelTypeSchema>

export const ChannelSchema = Type.Object(
  {
    from: Type.Optional(
      Type.Union([
        Type.Object(
          {
            type: Type.String({
              description: 'The type of connection. Must be `app`',
              examples: ['app'],
            }),
            user: Type.String({ description: 'The username to connect to', examples: ['jamie'] }),
          },
          { description: 'Connect to an App User' },
        ),
        Type.Object(
          {
            number: Type.String({
              pattern: '\\d{7,15}',
              minLength: 7,
              maxLength: 15,
              description: 'The phone number to connect to',
              examples: ['14155550100'],
            }),
            type: Type.String({
              description: 'The type of connection. Must be `phone`',
              examples: ['phone'],
            }),
          },
          { description: 'Connect to a Phone (PSTN) number' },
        ),
        Type.Object(
          {
            type: Type.String({
              description: 'The type of connection. Must be `sip`',
              examples: ['sip'],
            }),
            uri: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 50,
                description: 'The SIP URI to connect to',
                examples: ['sip:rebekka@sip.example.com'],
              }),
            ),
          },
          { description: 'Connect to a SIP Endpoint' },
        ),
        Type.Object(
          {
            'content-type': Type.Union(
              [Type.Literal('audio/l16;rate=8000'), Type.Literal('audio/l16;rate=16000')],
              { examples: ['audio/l16;rate=16000'] },
            ),
            headers: Type.Optional(
              Type.Object(
                {
                  customer_id: Type.Optional(
                    Type.String({
                      description:
                        'This is an example header. You can provide any headers you may need',
                      examples: ['ABC123'],
                    }),
                  ),
                },
                { description: 'Details of the Websocket you want to connect to' },
              ),
            ),
            type: Type.String({
              description: 'The type of connection. Must be `websocket`',
              examples: ['websocket'],
            }),
            uri: Type.Optional(
              Type.String({ minLength: 1, maxLength: 50, examples: ['wss://example.com/socket'] }),
            ),
          },
          { description: 'Connect to a Websocket' },
        ),
        Type.Object(
          {
            extension: Type.String({ examples: ['1234'] }),
            type: Type.String({
              description: 'The type of connection. Must be `vbc`',
              examples: ['vbc'],
            }),
          },
          { description: 'Connect to a VBC extension' },
        ),
      ]),
    ),
    leg_id: Type.Optional(LegIdSchema),
    leg_ids: Type.Optional(
      Type.Array(Type.Object({ leg_id: Type.Optional(LegIdSchema) }), {
        description:
          'Leg ids associated with this Channel. The first item in the array represents the main active Leg. The second item, if exists, represents a screen-share Leg.',
      }),
    ),
    to: Type.Optional(
      Type.Union([
        Type.Unknown(),
        Type.Object(
          {
            dtmfAnswer: Type.Optional(
              Type.String({
                description:
                  'Provide [DTMF digits](https://developer.nexmo.com/voice/voice-api/guides/dtmf) to send when the call is answered',
                examples: ['p*123#'],
              }),
            ),
            number: Type.Unknown(),
            type: Type.String({
              description: 'The type of connection. Must be `phone`',
              examples: ['phone'],
            }),
          },
          { description: 'Connect to a Phone (PSTN) number' },
        ),
        Type.Unknown(),
        Type.Unknown(),
        Type.Unknown(),
      ]),
    ),
    type: Type.Optional(ChannelTypeSchema),
  },
  {
    ref: 'channel',
    description:
      'A user who joins a conversation as a member can have one channel per membership type. Channels can be `app`, `phone`, `sip`, `websocket`, or `vbc`',
  },
)

export type Channel = Static<typeof ChannelSchema>

export const ChannelNumberSchema = Type.String({
  ref: 'channel_number',
  description: 'this can be a phone number or a random string',
  examples: ['a447700900585'],
})

export type ChannelNumber = Static<typeof ChannelNumberSchema>

export const ConversationIdSchema = Type.String({
  ref: 'conversation_id',
  description: 'The unique identifier for this conversation',
  examples: ['CON-63f61863-4a51-4f6b-86e1-46edebio0391'],
})

export type ConversationId = Static<typeof ConversationIdSchema>

export const ConversationPropertiesSchema = Type.Object(
  {
    ttl: Type.Optional(
      Type.Number({
        description: 'Time to leave. After how many seconds an empty conversation is deleted.',
        examples: [60],
      }),
    ),
  },
  { ref: 'conversation_properties', description: 'Conversation properties' },
)

export type ConversationProperties = Static<typeof ConversationPropertiesSchema>

export const DisplayNameSchema = Type.String({
  ref: 'display_name',
  description: 'The display name for the conversation. It does not have to be unique',
  examples: ['Customer Chat'],
})

export type DisplayName = Static<typeof DisplayNameSchema>

export const DisplayNameUserSchema = Type.String({
  ref: 'display_name_user',
  description: 'A string to be displayed as user name. It does not need to be unique',
  examples: ['My User Name'],
})

export type DisplayNameUser = Static<typeof DisplayNameUserSchema>

export const EventBodySchema = Type.Object(
  {},
  { ref: 'event_body', description: 'Event Body', examples: [{ text: 'My Text' }] },
)

export type EventBody = Static<typeof EventBodySchema>

export const EventIdSchema = Type.String({
  ref: 'event_id',
  description: 'Event id. This is a progressive integer',
  examples: ['5'],
})

export type EventId = Static<typeof EventIdSchema>

export const EventMethodSchema = Type.Optional(
  Type.String({
    ref: 'event_method',
    description: 'The HTTP method used to send event information to event_url.',
    examples: ['POST'],
    default: 'POST',
  }),
)

export type EventMethod = Static<typeof EventMethodSchema>

export const MemberIdSchema = Type.String({
  ref: 'member_id',
  description: 'Member ID',
  examples: ['MEM-63f61863-4a51-4f6b-86e1-46edebio0391'],
})

export type MemberId = Static<typeof MemberIdSchema>

export const HrefEventSchema = Type.String({
  ref: 'href_event',
  description: 'A link towards a conversation event included in Conversation API',
  examples: [
    'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391/events/1',
  ],
})

export type HrefEvent = Static<typeof HrefEventSchema>

export const MemberStateSchema = Type.Union(
  [Type.Literal('invited'), Type.Literal('joined'), Type.Literal('left'), Type.Literal('unknown')],
  {
    ref: 'member_state',
    description:
      'The state that the member is in. Possible values are `invited`, `joined`, `left`, or `unknown`',
    examples: ['invited'],
  },
)

export type MemberState = Static<typeof MemberStateSchema>

export const TimestampCreatedSchema = Type.String({
  ref: 'timestamp_created',
  description: 'Time of creation',
  examples: ['2020-01-01T14:00:00.00Z'],
})

export type TimestampCreated = Static<typeof TimestampCreatedSchema>

export const EventTypeSchema = Type.String({
  ref: 'event_type',
  description: 'Event type',
  examples: ['text'],
})

export type EventType = Static<typeof EventTypeSchema>

export const EventRetrievedSchema = Type.Object(
  {
    body: EventBodySchema,
    from: Type.Optional(MemberIdSchema),
    href: HrefEventSchema,
    id: EventIdSchema,
    state: Type.Optional(MemberStateSchema),
    timestamp: TimestampCreatedSchema,
    to: Type.Optional(MemberIdSchema),
    type: EventTypeSchema,
  },
  { ref: 'event_retrieved', description: 'Retrieve Events Response Payload Object Item' },
)

export type EventRetrieved = Static<typeof EventRetrievedSchema>

export const EventUrlSchema = Type.Array(Type.String(), {
  ref: 'event_url',
  description: 'The webhook endpoint where recording progress events are sent to.',
  examples: [['https://example.com/event']],
})

export type EventUrl = Static<typeof EventUrlSchema>

export const FormatSchema = Type.Optional(
  Type.Union([Type.Literal('mp3'), Type.Literal('wav')], {
    ref: 'format',
    description: 'Record the Conversation in a specific format.',
    examples: ['mp3'],
    default: 'mp3',
  }),
)

export type Format = Static<typeof FormatSchema>

export const HrefSchema = Type.String({
  ref: 'href',
  description: 'A link towards a resources included in Conversation API',
  examples: ['https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391'],
})

export type Href = Static<typeof HrefSchema>

export const HrefMemberSchema = Type.String({
  ref: 'href_member',
  description: 'A link towards a member included in Conversation API',
  examples: [
    'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391/members/MEM-63f61863-4a51-4f6b-86e1-46edebio0391',
  ],
})

export type HrefMember = Static<typeof HrefMemberSchema>

export const HrefRtcSchema = Type.String({
  ref: 'href_rtc',
  description: 'A link towards a rtc (leg) included in Conversation API',
  examples: [
    'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391/rtc/7777777777777',
  ],
})

export type HrefRtc = Static<typeof HrefRtcSchema>

export const HrefUserSchema = Type.String({
  ref: 'href_user',
  description: 'A link towards a user included in Conversation API',
  examples: ['https://api.nexmo.com/v0.1/users/USR-63f61863-4a51-4f6b-86e1-46edebio0391'],
})

export type HrefUser = Static<typeof HrefUserSchema>

export const ImageUrlSchema = Type.String({
  ref: 'image_url',
  description: "A link to an image for conversations' and users' avatars",
  examples: ['https://example.com/image.png'],
})

export type ImageUrl = Static<typeof ImageUrlSchema>

export const UserIdSchema = Type.String({
  ref: 'user_id',
  description: 'User ID',
  examples: ['USR-63f61863-4a51-4f6b-86e1-46edebio0391'],
})

export type UserId = Static<typeof UserIdSchema>

export const InitiatorSchema = Type.Object(
  {
    joined: Type.Optional(
      Type.Object({
        isSystem: Type.Optional(
          Type.Boolean({
            description:
              '`true` if the user was invited by an admin JWT. `user_id` and `member_id` will not exist if `true`',
          }),
        ),
        member_id: Type.Optional(MemberIdSchema),
        user_id: Type.Optional(UserIdSchema),
      }),
    ),
  },
  { ref: 'initiator' },
)

export type Initiator = Static<typeof InitiatorSchema>

export const KnockerIdSchema = Type.String({
  ref: 'knocker_id',
  description: 'Knocker ID. A knocker is a pre-member of a conversation who does not exist yet',
  examples: ['a972836a-450f-35fa-156c-52a2ab5b7d25'],
})

export type KnockerId = Static<typeof KnockerIdSchema>

export const LegStateSchema = Type.Literal('terminated', {
  ref: 'leg_state',
  description: 'Leg Status',
  examples: ['terminated'],
})

export type LegState = Static<typeof LegStateSchema>

export const MediaSchema = Type.Object(
  {},
  {
    ref: 'media',
    description: 'Media Object',
    examples: [{ audio_settings: { earmuffed: false, enabled: false, muted: false } }],
  },
)

export type Media = Static<typeof MediaSchema>

export const MemberActionSchema = Type.Union([Type.Literal('invite'), Type.Literal('join')], {
  ref: 'member_action',
  description: 'Invite or join a member to a conversation',
  examples: ['join'],
})

export type MemberAction = Static<typeof MemberActionSchema>

export const MemberIdInvitingSchema = Type.String({
  ref: 'member_id_inviting',
  description: 'Member ID of the member that sends the invitation',
  examples: ['MEM-63f61863-4a51-4f6b-86e1-46edebio0391'],
})

export type MemberIdInviting = Static<typeof MemberIdInvitingSchema>

export const NameSchema = Type.String({
  ref: 'name',
  description: 'Unique name',
  examples: ['my_unique_name'],
})

export type Name = Static<typeof NameSchema>

export const NameConversationSchema = Type.String({
  ref: 'name_conversation',
  description: 'Unique name for a conversation',
  examples: ['customer_chat'],
})

export type NameConversation = Static<typeof NameConversationSchema>

export const NameUserSchema = Type.String({
  ref: 'name_user',
  description: 'Unique name for a user',
  examples: ['my_user_name'],
})

export type NameUser = Static<typeof NameUserSchema>

export const PageSizeSchema = Type.Optional(
  Type.Number({
    ref: 'page_size',
    minimum: 1,
    maximum: 100,
    description: 'The amount of records returned in this response',
    examples: [50],
    default: 10,
  }),
)

export type PageSize = Static<typeof PageSizeSchema>

export const RecordIndexSchema = Type.Optional(
  Type.Number({
    ref: 'record_index',
    minimum: 0,
    description:
      'Return `page_size` amount of conversations from this index in the response. That is, if your request returns 300 conversations, set `record_index` to 5 in order to return conversations 50 to 59. The default value is 0. That is, the first `page_size` calls.',
    examples: [0],
    default: 0,
  }),
)

export type RecordIndex = Static<typeof RecordIndexSchema>

export const SplitSchema = Type.Optional(
  Type.String({
    ref: 'split',
    description: 'Record the sent and received audio in separate channels of a stereo recording',
    examples: ['conversation'],
    default: 'conversation',
  }),
)

export type Split = Static<typeof SplitSchema>

export const TimestampSchema = Type.String({
  ref: 'timestamp',
  description: 'Timestamp',
  examples: ['2020-01-01T14:00:00.00Z'],
})

export type Timestamp = Static<typeof TimestampSchema>

export const TimestampDestroyedSchema = Type.String({
  ref: 'timestamp_destroyed',
  description: 'Time of last update',
  examples: ['2020-01-01T14:20:00.00Z'],
})

export type TimestampDestroyed = Static<typeof TimestampDestroyedSchema>

export const TimestampLegEndTimeSchema = Type.String({
  ref: 'timestamp_leg_end_time',
  description: 'Time of leg end',
  examples: ['2020-01-01T14:00:00.00Z'],
})

export type TimestampLegEndTime = Static<typeof TimestampLegEndTimeSchema>

export const TimestampLegStartTimeSchema = Type.String({
  ref: 'timestamp_leg_start_time',
  description: 'Time of leg start',
  examples: ['2020-01-01T14:00:00.00Z'],
})

export type TimestampLegStartTime = Static<typeof TimestampLegStartTimeSchema>

export const TimestampObjLegSchema = Type.Object(
  {
    end: Type.Optional(TimestampSchema),
    request: Type.Optional(TimestampSchema),
    start: Type.Optional(TimestampCreatedSchema),
  },
  { ref: 'timestamp_obj_leg' },
)

export type TimestampObjLeg = Static<typeof TimestampObjLegSchema>

export const TimestampUpdatedSchema = Type.String({
  ref: 'timestamp_updated',
  description: 'Time of last update',
  examples: ['2020-01-01T14:05:00.00Z'],
})

export type TimestampUpdated = Static<typeof TimestampUpdatedSchema>

export const TimestampResConversationSchema = Type.Object(
  {
    created: Type.Optional(TimestampCreatedSchema),
    destroyed: Type.Optional(TimestampDestroyedSchema),
    updated: Type.Optional(TimestampUpdatedSchema),
  },
  { ref: 'timestamp_res_conversation' },
)

export type TimestampResConversation = Static<typeof TimestampResConversationSchema>

export const TimestampResEventSchema = Type.String({
  ref: 'timestamp_res_event',
  description: 'Time of event creation',
  examples: ['2020-01-01T14:00:00.00Z'],
})

export type TimestampResEvent = Static<typeof TimestampResEventSchema>

export const TimestampResMemberSchema = Type.Object(
  {
    invited: Type.Optional(TimestampSchema),
    joined: Type.Optional(TimestampSchema),
    left: Type.Optional(TimestampSchema),
  },
  { ref: 'timestamp_res_member' },
)

export type TimestampResMember = Static<typeof TimestampResMemberSchema>

export const UserIdOrUserNameSchema = Type.String({
  ref: 'user_id_or_user_name',
  description: 'user name or user id of the inviter',
  examples: ['someone_else_user_name'],
})

export type UserIdOrUserName = Static<typeof UserIdOrUserNameSchema>

export const ConversationIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DateEndParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['2018-01-01 12:00:00'] })),
)
export const DateStartParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['2018-01-01 10:00:00'] })),
)
export const EventIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LegIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MemberIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OrderParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [Type.Literal('asc'), Type.Literal('desc'), Type.Literal('ASC'), Type.Literal('DESC')],
        { default: 'asc' },
      ),
    ),
  ),
)
export const PageSizeParamsSchema = resolver(toStandardSchemaV1(PageSizeSchema))
export const RecordIndexParamsSchema = resolver(toStandardSchemaV1(RecordIndexSchema))
export const UserIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const ConversationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            display_name: Type.Optional(DisplayNameSchema),
            image_url: Type.Optional(ImageUrlSchema),
            name: Type.Optional(NameConversationSchema),
            properties: Type.Optional(ConversationPropertiesSchema),
          }),
        ),
      ),
    },
  },
  description: 'Conversation Request Payload Object',
}
export const EmptyBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({}, { examples: [{}] }))),
    },
  },
  description: 'Conversation Request Payload Object',
  required: true,
}
export const RecordConversationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            action: ActionSchema,
            event_method: Type.Optional(EventMethodSchema),
            event_url: Type.Optional(EventUrlSchema),
            format: Type.Optional(FormatSchema),
            split: Type.Optional(SplitSchema),
          }),
        ),
      ),
    },
  },
  description: 'Record Conversation Request Payload Object',
}

export const ConversationLiteResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ href: HrefConversationSchema, id: ConversationIdSchema })),
      ),
    },
  },
  description: 'Create / Update Conversation Response Payload Object',
}
export const SuccessEmptyJSONResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({}, { description: 'Empty JSON payload', examples: [{}] })),
      ),
    },
  },
  description: 'Success response with empty JSON',
}
