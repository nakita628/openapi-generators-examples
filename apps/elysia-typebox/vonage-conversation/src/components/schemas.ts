import { t } from 'elysia'

export const HrefConversationSchema = t.String({
  format: 'url',
  example: 'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391',
  description: 'A link towards a conversation included in Conversation API',
})

export const LinksConversationSchema = t.Object({
  self: t.Optional(t.Object({ href: t.Optional(HrefConversationSchema) })),
})

export const HrefConversationsListSchema = t.String({
  format: 'url',
  example: 'https://api.nexmo.com/v0.1/conversations?page_size=2&record_index=10&',
  description: 'A link towards a conversations list included in Conversation API',
})

export const LinksConversationsListSchema = t.Object(
  { self: t.Object({ href: HrefConversationsListSchema }) },
  {
    description:
      'A series of links between resources in this API in the http://stateless.co/hal_specification.html.',
  },
)

export const ActionSchema = t.UnionEnum(['start', 'stop'], {
  example: 'start',
  description: 'Recording Action',
  default: undefined,
})

export const LegIdSchema = t.String({
  example: 'a595959595959595995',
  description: 'The id of the leg. rtc_id and call_id are leg id',
})

export const ChannelTypeSchema = t.UnionEnum(['app', 'phone', 'sip', 'websocket', 'vbc'], {
  example: 'phone',
  description: 'Channel type',
  default: undefined,
})

export const ChannelSchema = t.Object(
  {
    from: t.Optional(
      t.Union([
        t.Object(
          {
            type: t.String({
              example: 'app',
              description: 'The type of connection. Must be `app`',
            }),
            user: t.String({ example: 'jamie', description: 'The username to connect to' }),
          },
          { description: 'Connect to an App User' },
        ),
        t.Object(
          {
            number: t.String({
              pattern: '\\d{7,15}',
              minLength: 7,
              maxLength: 15,
              example: '14155550100',
              description: 'The phone number to connect to',
            }),
            type: t.String({
              example: 'phone',
              description: 'The type of connection. Must be `phone`',
            }),
          },
          { description: 'Connect to a Phone (PSTN) number' },
        ),
        t.Object(
          {
            type: t.String({
              example: 'sip',
              description: 'The type of connection. Must be `sip`',
            }),
            uri: t.Optional(
              t.String({
                minLength: 1,
                maxLength: 50,
                example: 'sip:rebekka@sip.example.com',
                description: 'The SIP URI to connect to',
              }),
            ),
          },
          { description: 'Connect to a SIP Endpoint' },
        ),
        t.Object(
          {
            'content-type': t.UnionEnum(['audio/l16;rate=8000', 'audio/l16;rate=16000'], {
              example: 'audio/l16;rate=16000',
              default: undefined,
            }),
            headers: t.Optional(
              t.Object(
                {
                  customer_id: t.Optional(
                    t.String({
                      example: 'ABC123',
                      description:
                        'This is an example header. You can provide any headers you may need',
                    }),
                  ),
                },
                { description: 'Details of the Websocket you want to connect to' },
              ),
            ),
            type: t.String({
              example: 'websocket',
              description: 'The type of connection. Must be `websocket`',
            }),
            uri: t.Optional(
              t.String({ minLength: 1, maxLength: 50, example: 'wss://example.com/socket' }),
            ),
          },
          { description: 'Connect to a Websocket' },
        ),
        t.Object(
          {
            extension: t.String({ example: '1234' }),
            type: t.String({
              example: 'vbc',
              description: 'The type of connection. Must be `vbc`',
            }),
          },
          { description: 'Connect to a VBC extension' },
        ),
      ]),
    ),
    leg_id: t.Optional(LegIdSchema),
    leg_ids: t.Optional(
      t.Array(t.Object({ leg_id: t.Optional(LegIdSchema) }), {
        description:
          'Leg ids associated with this Channel. The first item in the array represents the main active Leg. The second item, if exists, represents a screen-share Leg.',
      }),
    ),
    to: t.Optional(
      t.Union([
        t.Unknown(),
        t.Object(
          {
            dtmfAnswer: t.Optional(
              t.String({
                example: 'p*123#',
                description:
                  'Provide [DTMF digits](https://developer.nexmo.com/voice/voice-api/guides/dtmf) to send when the call is answered',
              }),
            ),
            number: t.Unknown(),
            type: t.String({
              example: 'phone',
              description: 'The type of connection. Must be `phone`',
            }),
          },
          { description: 'Connect to a Phone (PSTN) number' },
        ),
        t.Unknown(),
        t.Unknown(),
        t.Unknown(),
      ]),
    ),
    type: t.Optional(ChannelTypeSchema),
  },
  {
    description:
      'A user who joins a conversation as a member can have one channel per membership type. Channels can be `app`, `phone`, `sip`, `websocket`, or `vbc`',
  },
)

export const ChannelNumberSchema = t.String({
  example: 'a447700900585',
  description: 'this can be a phone number or a random string',
})

export const ConversationIdSchema = t.String({
  example: 'CON-63f61863-4a51-4f6b-86e1-46edebio0391',
  description: 'The unique identifier for this conversation',
})

export const ConversationPropertiesSchema = t.Object(
  {
    ttl: t.Optional(
      t.Number({
        example: 60,
        description: 'Time to leave. After how many seconds an empty conversation is deleted.',
      }),
    ),
  },
  { description: 'Conversation properties' },
)

export const DisplayNameSchema = t.String({
  example: 'Customer Chat',
  description: 'The display name for the conversation. It does not have to be unique',
})

export const DisplayNameUserSchema = t.String({
  example: 'My User Name',
  description: 'A string to be displayed as user name. It does not need to be unique',
})

export const EventBodySchema = t.Object(
  {},
  { example: { text: 'My Text' }, description: 'Event Body' },
)

export const EventIdSchema = t.String({
  example: '5',
  description: 'Event id. This is a progressive integer',
})

export const EventMethodSchema = t.String({
  example: 'POST',
  description: 'The HTTP method used to send event information to event_url.',
  default: 'POST',
})

export const MemberIdSchema = t.String({
  example: 'MEM-63f61863-4a51-4f6b-86e1-46edebio0391',
  description: 'Member ID',
})

export const HrefEventSchema = t.String({
  format: 'url',
  example:
    'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391/events/1',
  description: 'A link towards a conversation event included in Conversation API',
})

export const MemberStateSchema = t.UnionEnum(['invited', 'joined', 'left', 'unknown'], {
  example: 'invited',
  description:
    'The state that the member is in. Possible values are `invited`, `joined`, `left`, or `unknown`',
  default: undefined,
})

export const TimestampCreatedSchema = t.String({
  example: '2020-01-01T14:00:00.00Z',
  description: 'Time of creation',
})

export const EventTypeSchema = t.String({ example: 'text', description: 'Event type' })

export const EventRetrievedSchema = t.Object(
  {
    body: EventBodySchema,
    from: t.Optional(MemberIdSchema),
    href: HrefEventSchema,
    id: EventIdSchema,
    state: t.Optional(MemberStateSchema),
    timestamp: TimestampCreatedSchema,
    to: t.Optional(MemberIdSchema),
    type: EventTypeSchema,
  },
  { description: 'Retrieve Events Response Payload Object Item' },
)

export const EventUrlSchema = t.Array(t.String({ format: 'url' }), {
  example: ['https://example.com/event'],
  description: 'The webhook endpoint where recording progress events are sent to.',
})

export const FormatSchema = t.UnionEnum(['mp3', 'wav'], {
  example: 'mp3',
  description: 'Record the Conversation in a specific format.',
  default: 'mp3',
})

export const HrefSchema = t.String({
  format: 'url',
  example: 'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391',
  description: 'A link towards a resources included in Conversation API',
})

export const HrefMemberSchema = t.String({
  format: 'url',
  example:
    'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391/members/MEM-63f61863-4a51-4f6b-86e1-46edebio0391',
  description: 'A link towards a member included in Conversation API',
})

export const HrefRtcSchema = t.String({
  format: 'url',
  example:
    'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391/rtc/7777777777777',
  description: 'A link towards a rtc (leg) included in Conversation API',
})

export const HrefUserSchema = t.String({
  format: 'url',
  example: 'https://api.nexmo.com/v0.1/users/USR-63f61863-4a51-4f6b-86e1-46edebio0391',
  description: 'A link towards a user included in Conversation API',
})

export const ImageUrlSchema = t.String({
  format: 'url',
  example: 'https://example.com/image.png',
  description: "A link to an image for conversations' and users' avatars",
})

export const UserIdSchema = t.String({
  example: 'USR-63f61863-4a51-4f6b-86e1-46edebio0391',
  description: 'User ID',
})

export const InitiatorSchema = t.Object({
  joined: t.Optional(
    t.Object({
      isSystem: t.Optional(
        t.Boolean({
          description:
            '`true` if the user was invited by an admin JWT. `user_id` and `member_id` will not exist if `true`',
        }),
      ),
      member_id: t.Optional(MemberIdSchema),
      user_id: t.Optional(UserIdSchema),
    }),
  ),
})

export const KnockerIdSchema = t.String({
  example: 'a972836a-450f-35fa-156c-52a2ab5b7d25',
  description: 'Knocker ID. A knocker is a pre-member of a conversation who does not exist yet',
})

export const LegStateSchema = t.Literal('terminated', {
  example: 'terminated',
  description: 'Leg Status',
})

export const MediaSchema = t.Object(
  {},
  {
    example: { audio_settings: { earmuffed: false, enabled: false, muted: false } },
    description: 'Media Object',
  },
)

export const MemberActionSchema = t.UnionEnum(['invite', 'join'], {
  example: 'join',
  description: 'Invite or join a member to a conversation',
  default: undefined,
})

export const MemberIdInvitingSchema = t.String({
  example: 'MEM-63f61863-4a51-4f6b-86e1-46edebio0391',
  description: 'Member ID of the member that sends the invitation',
})

export const NameSchema = t.String({ example: 'my_unique_name', description: 'Unique name' })

export const NameConversationSchema = t.String({
  example: 'customer_chat',
  description: 'Unique name for a conversation',
})

export const NameUserSchema = t.String({
  example: 'my_user_name',
  description: 'Unique name for a user',
})

export const PageSizeSchema = t.Number({
  minimum: 1,
  maximum: 100,
  example: 50,
  description: 'The amount of records returned in this response',
  default: 10,
})

export const RecordIndexSchema = t.Number({
  minimum: 0,
  example: 0,
  description:
    'Return `page_size` amount of conversations from this index in the response. That is, if your request returns 300 conversations, set `record_index` to 5 in order to return conversations 50 to 59. The default value is 0. That is, the first `page_size` calls.',
  default: 0,
})

export const SplitSchema = t.String({
  example: 'conversation',
  description: 'Record the sent and received audio in separate channels of a stereo recording',
  default: 'conversation',
})

export const TimestampSchema = t.String({
  example: '2020-01-01T14:00:00.00Z',
  description: 'Timestamp',
})

export const TimestampDestroyedSchema = t.String({
  example: '2020-01-01T14:20:00.00Z',
  description: 'Time of last update',
})

export const TimestampLegEndTimeSchema = t.String({
  example: '2020-01-01T14:00:00.00Z',
  description: 'Time of leg end',
})

export const TimestampLegStartTimeSchema = t.String({
  example: '2020-01-01T14:00:00.00Z',
  description: 'Time of leg start',
})

export const TimestampObjLegSchema = t.Object({
  end: t.Optional(TimestampSchema),
  request: t.Optional(TimestampSchema),
  start: t.Optional(TimestampCreatedSchema),
})

export const TimestampUpdatedSchema = t.String({
  example: '2020-01-01T14:05:00.00Z',
  description: 'Time of last update',
})

export const TimestampResConversationSchema = t.Object({
  created: t.Optional(TimestampCreatedSchema),
  destroyed: t.Optional(TimestampDestroyedSchema),
  updated: t.Optional(TimestampUpdatedSchema),
})

export const TimestampResEventSchema = t.String({
  example: '2020-01-01T14:00:00.00Z',
  description: 'Time of event creation',
})

export const TimestampResMemberSchema = t.Object({
  invited: t.Optional(TimestampSchema),
  joined: t.Optional(TimestampSchema),
  left: t.Optional(TimestampSchema),
})

export const UserIdOrUserNameSchema = t.String({
  example: 'someone_else_user_name',
  description: 'user name or user id of the inviter',
})
