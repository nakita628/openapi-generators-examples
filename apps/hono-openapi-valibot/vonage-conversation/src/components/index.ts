import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const HrefConversationSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('A link towards a conversation included in Conversation API'),
    v.metadata({
      examples: [
        'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391',
      ],
    }),
  ),
  v.metadata({ ref: 'href_conversation' }),
)

export type HrefConversation = v.InferOutput<typeof HrefConversationSchema>

export const LinksConversationSchema = v.pipe(
  v.partial(v.object({ self: v.partial(v.object({ href: HrefConversationSchema })) })),
  v.metadata({ ref: '_links_conversation' }),
)

export type LinksConversation = v.InferOutput<typeof LinksConversationSchema>

export const HrefConversationsListSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('A link towards a conversations list included in Conversation API'),
    v.metadata({
      examples: ['https://api.nexmo.com/v0.1/conversations?page_size=2&record_index=10&'],
    }),
  ),
  v.metadata({ ref: 'href_conversations_list' }),
)

export type HrefConversationsList = v.InferOutput<typeof HrefConversationsListSchema>

export const LinksConversationsListSchema = v.pipe(
  v.pipe(
    v.object({ self: v.object({ href: HrefConversationsListSchema }) }),
    v.description(
      'A series of links between resources in this API in the http://stateless.co/hal_specification.html.',
    ),
  ),
  v.metadata({ ref: '_links_conversations_list' }),
)

export type LinksConversationsList = v.InferOutput<typeof LinksConversationsListSchema>

export const ActionSchema = v.pipe(
  v.pipe(
    v.picklist(['start', 'stop']),
    v.description('Recording Action'),
    v.metadata({ examples: ['start'] }),
  ),
  v.metadata({ ref: 'action' }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const LegIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The id of the leg. rtc_id and call_id are leg id'),
    v.metadata({ examples: ['a595959595959595995'] }),
  ),
  v.metadata({ ref: 'leg_id' }),
)

export type LegId = v.InferOutput<typeof LegIdSchema>

export const ChannelTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['app', 'phone', 'sip', 'websocket', 'vbc']),
    v.description('Channel type'),
    v.metadata({ examples: ['phone'] }),
  ),
  v.metadata({ ref: 'channel_type' }),
)

export type ChannelType = v.InferOutput<typeof ChannelTypeSchema>

export const ChannelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        from: v.union([
          v.pipe(
            v.object({
              type: v.pipe(
                v.string(),
                v.description('The type of connection. Must be `app`'),
                v.metadata({ examples: ['app'] }),
              ),
              user: v.pipe(
                v.string(),
                v.description('The username to connect to'),
                v.metadata({ examples: ['jamie'] }),
              ),
            }),
            v.description('Connect to an App User'),
          ),
          v.pipe(
            v.object({
              number: v.pipe(
                v.pipe(v.string(), v.regex(/\d{7,15}/), v.minCodePoints(7), v.maxCodePoints(15)),
                v.description('The phone number to connect to'),
                v.metadata({ examples: ['14155550100'] }),
              ),
              type: v.pipe(
                v.string(),
                v.description('The type of connection. Must be `phone`'),
                v.metadata({ examples: ['phone'] }),
              ),
            }),
            v.description('Connect to a Phone (PSTN) number'),
          ),
          v.pipe(
            v.object({
              type: v.pipe(
                v.string(),
                v.description('The type of connection. Must be `sip`'),
                v.metadata({ examples: ['sip'] }),
              ),
              uri: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.description('The SIP URI to connect to'),
                  v.metadata({ examples: ['sip:rebekka@sip.example.com'] }),
                ),
              ),
            }),
            v.description('Connect to a SIP Endpoint'),
          ),
          v.pipe(
            v.object({
              'content-type': v.pipe(
                v.picklist(['audio/l16;rate=8000', 'audio/l16;rate=16000']),
                v.metadata({ examples: ['audio/l16;rate=16000'] }),
              ),
              headers: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      customer_id: v.pipe(
                        v.string(),
                        v.description(
                          'This is an example header. You can provide any headers you may need',
                        ),
                        v.metadata({ examples: ['ABC123'] }),
                      ),
                    }),
                  ),
                  v.description('Details of the Websocket you want to connect to'),
                ),
              ),
              type: v.pipe(
                v.string(),
                v.description('The type of connection. Must be `websocket`'),
                v.metadata({ examples: ['websocket'] }),
              ),
              uri: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                  v.metadata({ examples: ['wss://example.com/socket'] }),
                ),
              ),
            }),
            v.description('Connect to a Websocket'),
          ),
          v.pipe(
            v.object({
              extension: v.pipe(v.string(), v.metadata({ examples: ['1234'] })),
              type: v.pipe(
                v.string(),
                v.description('The type of connection. Must be `vbc`'),
                v.metadata({ examples: ['vbc'] }),
              ),
            }),
            v.description('Connect to a VBC extension'),
          ),
        ]),
        leg_id: LegIdSchema,
        leg_ids: v.pipe(
          v.array(v.partial(v.object({ leg_id: LegIdSchema }))),
          v.description(
            'Leg ids associated with this Channel. The first item in the array represents the main active Leg. The second item, if exists, represents a screen-share Leg.',
          ),
        ),
        to: v.union([
          v.unknown(),
          v.pipe(
            v.object({
              dtmfAnswer: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Provide [DTMF digits](https://developer.nexmo.com/voice/voice-api/guides/dtmf) to send when the call is answered',
                  ),
                  v.metadata({ examples: ['p*123#'] }),
                ),
              ),
              number: v.unknown(),
              type: v.pipe(
                v.string(),
                v.description('The type of connection. Must be `phone`'),
                v.metadata({ examples: ['phone'] }),
              ),
            }),
            v.description('Connect to a Phone (PSTN) number'),
          ),
          v.unknown(),
          v.unknown(),
          v.unknown(),
        ]),
        type: ChannelTypeSchema,
      }),
    ),
    v.description(
      'A user who joins a conversation as a member can have one channel per membership type. Channels can be `app`, `phone`, `sip`, `websocket`, or `vbc`',
    ),
  ),
  v.metadata({ ref: 'channel' }),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const ChannelNumberSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('this can be a phone number or a random string'),
    v.metadata({ examples: ['a447700900585'] }),
  ),
  v.metadata({ ref: 'channel_number' }),
)

export type ChannelNumber = v.InferOutput<typeof ChannelNumberSchema>

export const ConversationIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The unique identifier for this conversation'),
    v.metadata({ examples: ['CON-63f61863-4a51-4f6b-86e1-46edebio0391'] }),
  ),
  v.metadata({ ref: 'conversation_id' }),
)

export type ConversationId = v.InferOutput<typeof ConversationIdSchema>

export const ConversationPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ttl: v.pipe(
          v.number(),
          v.description('Time to leave. After how many seconds an empty conversation is deleted.'),
          v.metadata({ examples: [60] }),
        ),
      }),
    ),
    v.description('Conversation properties'),
  ),
  v.metadata({ ref: 'conversation_properties' }),
)

export type ConversationProperties = v.InferOutput<typeof ConversationPropertiesSchema>

export const DisplayNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The display name for the conversation. It does not have to be unique'),
    v.metadata({ examples: ['Customer Chat'] }),
  ),
  v.metadata({ ref: 'display_name' }),
)

export type DisplayName = v.InferOutput<typeof DisplayNameSchema>

export const DisplayNameUserSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('A string to be displayed as user name. It does not need to be unique'),
    v.metadata({ examples: ['My User Name'] }),
  ),
  v.metadata({ ref: 'display_name_user' }),
)

export type DisplayNameUser = v.InferOutput<typeof DisplayNameUserSchema>

export const EventBodySchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description('Event Body'),
    v.metadata({ examples: [{ text: 'My Text' }] }),
  ),
  v.metadata({ ref: 'event_body' }),
)

export type EventBody = v.InferOutput<typeof EventBodySchema>

export const EventIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Event id. This is a progressive integer'),
    v.metadata({ examples: ['5'] }),
  ),
  v.metadata({ ref: 'event_id' }),
)

export type EventId = v.InferOutput<typeof EventIdSchema>

export const EventMethodSchema = v.pipe(
  v.pipe(
    v.optional(v.string(), 'POST'),
    v.description('The HTTP method used to send event information to event_url.'),
    v.metadata({ examples: ['POST'] }),
  ),
  v.metadata({ ref: 'event_method' }),
)

export type EventMethod = v.InferOutput<typeof EventMethodSchema>

export const MemberIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Member ID'),
    v.metadata({ examples: ['MEM-63f61863-4a51-4f6b-86e1-46edebio0391'] }),
  ),
  v.metadata({ ref: 'member_id' }),
)

export type MemberId = v.InferOutput<typeof MemberIdSchema>

export const HrefEventSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('A link towards a conversation event included in Conversation API'),
    v.metadata({
      examples: [
        'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391/events/1',
      ],
    }),
  ),
  v.metadata({ ref: 'href_event' }),
)

export type HrefEvent = v.InferOutput<typeof HrefEventSchema>

export const MemberStateSchema = v.pipe(
  v.pipe(
    v.picklist(['invited', 'joined', 'left', 'unknown']),
    v.description(
      'The state that the member is in. Possible values are `invited`, `joined`, `left`, or `unknown`',
    ),
    v.metadata({ examples: ['invited'] }),
  ),
  v.metadata({ ref: 'member_state' }),
)

export type MemberState = v.InferOutput<typeof MemberStateSchema>

export const TimestampCreatedSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Time of creation'),
    v.metadata({ examples: ['2020-01-01T14:00:00.00Z'] }),
  ),
  v.metadata({ ref: 'timestamp_created' }),
)

export type TimestampCreated = v.InferOutput<typeof TimestampCreatedSchema>

export const EventTypeSchema = v.pipe(
  v.pipe(v.string(), v.description('Event type'), v.metadata({ examples: ['text'] })),
  v.metadata({ ref: 'event_type' }),
)

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const EventRetrievedSchema = v.pipe(
  v.pipe(
    v.object({
      body: EventBodySchema,
      from: v.optional(MemberIdSchema),
      href: HrefEventSchema,
      id: EventIdSchema,
      state: v.optional(MemberStateSchema),
      timestamp: TimestampCreatedSchema,
      to: v.optional(MemberIdSchema),
      type: EventTypeSchema,
    }),
    v.description('Retrieve Events Response Payload Object Item'),
  ),
  v.metadata({ ref: 'event_retrieved' }),
)

export type EventRetrieved = v.InferOutput<typeof EventRetrievedSchema>

export const EventUrlSchema = v.pipe(
  v.pipe(
    v.array(v.pipe(v.string(), v.url())),
    v.description('The webhook endpoint where recording progress events are sent to.'),
    v.metadata({ examples: [['https://example.com/event']] }),
  ),
  v.metadata({ ref: 'event_url' }),
)

export type EventUrl = v.InferOutput<typeof EventUrlSchema>

export const FormatSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['mp3', 'wav']), 'mp3'),
    v.description('Record the Conversation in a specific format.'),
    v.metadata({ examples: ['mp3'] }),
  ),
  v.metadata({ ref: 'format' }),
)

export type Format = v.InferOutput<typeof FormatSchema>

export const HrefSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('A link towards a resources included in Conversation API'),
    v.metadata({
      examples: [
        'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391',
      ],
    }),
  ),
  v.metadata({ ref: 'href' }),
)

export type Href = v.InferOutput<typeof HrefSchema>

export const HrefMemberSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('A link towards a member included in Conversation API'),
    v.metadata({
      examples: [
        'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391/members/MEM-63f61863-4a51-4f6b-86e1-46edebio0391',
      ],
    }),
  ),
  v.metadata({ ref: 'href_member' }),
)

export type HrefMember = v.InferOutput<typeof HrefMemberSchema>

export const HrefRtcSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('A link towards a rtc (leg) included in Conversation API'),
    v.metadata({
      examples: [
        'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391/rtc/7777777777777',
      ],
    }),
  ),
  v.metadata({ ref: 'href_rtc' }),
)

export type HrefRtc = v.InferOutput<typeof HrefRtcSchema>

export const HrefUserSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('A link towards a user included in Conversation API'),
    v.metadata({
      examples: ['https://api.nexmo.com/v0.1/users/USR-63f61863-4a51-4f6b-86e1-46edebio0391'],
    }),
  ),
  v.metadata({ ref: 'href_user' }),
)

export type HrefUser = v.InferOutput<typeof HrefUserSchema>

export const ImageUrlSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.url()),
    v.description("A link to an image for conversations' and users' avatars"),
    v.metadata({ examples: ['https://example.com/image.png'] }),
  ),
  v.metadata({ ref: 'image_url' }),
)

export type ImageUrl = v.InferOutput<typeof ImageUrlSchema>

export const UserIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('User ID'),
    v.metadata({ examples: ['USR-63f61863-4a51-4f6b-86e1-46edebio0391'] }),
  ),
  v.metadata({ ref: 'user_id' }),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const InitiatorSchema = v.pipe(
  v.partial(
    v.object({
      joined: v.partial(
        v.object({
          isSystem: v.pipe(
            v.boolean(),
            v.description(
              '`true` if the user was invited by an admin JWT. `user_id` and `member_id` will not exist if `true`',
            ),
          ),
          member_id: MemberIdSchema,
          user_id: UserIdSchema,
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'initiator' }),
)

export type Initiator = v.InferOutput<typeof InitiatorSchema>

export const KnockerIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Knocker ID. A knocker is a pre-member of a conversation who does not exist yet'),
    v.metadata({ examples: ['a972836a-450f-35fa-156c-52a2ab5b7d25'] }),
  ),
  v.metadata({ ref: 'knocker_id' }),
)

export type KnockerId = v.InferOutput<typeof KnockerIdSchema>

export const LegStateSchema = v.pipe(
  v.pipe(
    v.literal('terminated'),
    v.description('Leg Status'),
    v.metadata({ examples: ['terminated'] }),
  ),
  v.metadata({ ref: 'leg_state' }),
)

export type LegState = v.InferOutput<typeof LegStateSchema>

export const MediaSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Media Object'),
    v.metadata({
      examples: [{ audio_settings: { earmuffed: false, enabled: false, muted: false } }],
    }),
  ),
  v.metadata({ ref: 'media' }),
)

export type Media = v.InferOutput<typeof MediaSchema>

export const MemberActionSchema = v.pipe(
  v.pipe(
    v.picklist(['invite', 'join']),
    v.description('Invite or join a member to a conversation'),
    v.metadata({ examples: ['join'] }),
  ),
  v.metadata({ ref: 'member_action' }),
)

export type MemberAction = v.InferOutput<typeof MemberActionSchema>

export const MemberIdInvitingSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Member ID of the member that sends the invitation'),
    v.metadata({ examples: ['MEM-63f61863-4a51-4f6b-86e1-46edebio0391'] }),
  ),
  v.metadata({ ref: 'member_id_inviting' }),
)

export type MemberIdInviting = v.InferOutput<typeof MemberIdInvitingSchema>

export const NameSchema = v.pipe(
  v.pipe(v.string(), v.description('Unique name'), v.metadata({ examples: ['my_unique_name'] })),
  v.metadata({ ref: 'name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const NameConversationSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Unique name for a conversation'),
    v.metadata({ examples: ['customer_chat'] }),
  ),
  v.metadata({ ref: 'name_conversation' }),
)

export type NameConversation = v.InferOutput<typeof NameConversationSchema>

export const NameUserSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Unique name for a user'),
    v.metadata({ examples: ['my_user_name'] }),
  ),
  v.metadata({ ref: 'name_user' }),
)

export type NameUser = v.InferOutput<typeof NameUserSchema>

export const PageSizeSchema = v.pipe(
  v.pipe(
    v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(100)), 10),
    v.description('The amount of records returned in this response'),
    v.metadata({ examples: [50] }),
  ),
  v.metadata({ ref: 'page_size' }),
)

export type PageSize = v.InferOutput<typeof PageSizeSchema>

export const RecordIndexSchema = v.pipe(
  v.pipe(
    v.optional(v.pipe(v.number(), v.minValue(0)), 0),
    v.description(
      'Return `page_size` amount of conversations from this index in the response. That is, if your request returns 300 conversations, set `record_index` to 5 in order to return conversations 50 to 59. The default value is 0. That is, the first `page_size` calls.',
    ),
    v.metadata({ examples: [0] }),
  ),
  v.metadata({ ref: 'record_index' }),
)

export type RecordIndex = v.InferOutput<typeof RecordIndexSchema>

export const SplitSchema = v.pipe(
  v.pipe(
    v.optional(v.string(), 'conversation'),
    v.description('Record the sent and received audio in separate channels of a stereo recording'),
    v.metadata({ examples: ['conversation'] }),
  ),
  v.metadata({ ref: 'split' }),
)

export type Split = v.InferOutput<typeof SplitSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Timestamp'),
    v.metadata({ examples: ['2020-01-01T14:00:00.00Z'] }),
  ),
  v.metadata({ ref: 'timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const TimestampDestroyedSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Time of last update'),
    v.metadata({ examples: ['2020-01-01T14:20:00.00Z'] }),
  ),
  v.metadata({ ref: 'timestamp_destroyed' }),
)

export type TimestampDestroyed = v.InferOutput<typeof TimestampDestroyedSchema>

export const TimestampLegEndTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Time of leg end'),
    v.metadata({ examples: ['2020-01-01T14:00:00.00Z'] }),
  ),
  v.metadata({ ref: 'timestamp_leg_end_time' }),
)

export type TimestampLegEndTime = v.InferOutput<typeof TimestampLegEndTimeSchema>

export const TimestampLegStartTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Time of leg start'),
    v.metadata({ examples: ['2020-01-01T14:00:00.00Z'] }),
  ),
  v.metadata({ ref: 'timestamp_leg_start_time' }),
)

export type TimestampLegStartTime = v.InferOutput<typeof TimestampLegStartTimeSchema>

export const TimestampObjLegSchema = v.pipe(
  v.partial(
    v.object({ end: TimestampSchema, request: TimestampSchema, start: TimestampCreatedSchema }),
  ),
  v.metadata({ ref: 'timestamp_obj_leg' }),
)

export type TimestampObjLeg = v.InferOutput<typeof TimestampObjLegSchema>

export const TimestampUpdatedSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Time of last update'),
    v.metadata({ examples: ['2020-01-01T14:05:00.00Z'] }),
  ),
  v.metadata({ ref: 'timestamp_updated' }),
)

export type TimestampUpdated = v.InferOutput<typeof TimestampUpdatedSchema>

export const TimestampResConversationSchema = v.pipe(
  v.partial(
    v.object({
      created: TimestampCreatedSchema,
      destroyed: TimestampDestroyedSchema,
      updated: TimestampUpdatedSchema,
    }),
  ),
  v.metadata({ ref: 'timestamp_res_conversation' }),
)

export type TimestampResConversation = v.InferOutput<typeof TimestampResConversationSchema>

export const TimestampResEventSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Time of event creation'),
    v.metadata({ examples: ['2020-01-01T14:00:00.00Z'] }),
  ),
  v.metadata({ ref: 'timestamp_res_event' }),
)

export type TimestampResEvent = v.InferOutput<typeof TimestampResEventSchema>

export const TimestampResMemberSchema = v.pipe(
  v.partial(v.object({ invited: TimestampSchema, joined: TimestampSchema, left: TimestampSchema })),
  v.metadata({ ref: 'timestamp_res_member' }),
)

export type TimestampResMember = v.InferOutput<typeof TimestampResMemberSchema>

export const UserIdOrUserNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('user name or user id of the inviter'),
    v.metadata({ examples: ['someone_else_user_name'] }),
  ),
  v.metadata({ ref: 'user_id_or_user_name' }),
)

export type UserIdOrUserName = v.InferOutput<typeof UserIdOrUserNameSchema>

export const ConversationIdParamsSchema = resolver(v.string())
export const DateEndParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['2018-01-01 12:00:00'] })),
)
export const DateStartParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['2018-01-01 10:00:00'] })),
)
export const EventIdParamsSchema = resolver(v.string())
export const LegIdParamsSchema = resolver(v.string())
export const MemberIdParamsSchema = resolver(v.string())
export const OrderParamsSchema = resolver(
  v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC']), 'asc'),
)
export const PageSizeParamsSchema = resolver(PageSizeSchema)
export const RecordIndexParamsSchema = resolver(RecordIndexSchema)
export const UserIdParamsSchema = resolver(v.string())

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const ConversationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            display_name: DisplayNameSchema,
            image_url: ImageUrlSchema,
            name: NameConversationSchema,
            properties: ConversationPropertiesSchema,
          }),
        ),
      ),
    },
  },
  description: 'Conversation Request Payload Object',
}
export const EmptyBodyRequestBody = {
  content: {
    'application/json': { schema: resolver(v.pipe(v.object({}), v.metadata({ examples: [{}] }))) },
  },
  description: 'Conversation Request Payload Object',
  required: true,
}
export const RecordConversationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.object({
          action: ActionSchema,
          event_method: v.optional(EventMethodSchema),
          event_url: v.optional(EventUrlSchema),
          format: v.optional(FormatSchema),
          split: v.optional(SplitSchema),
        }),
      ),
    },
  },
  description: 'Record Conversation Request Payload Object',
}

export const ConversationLiteResponse = {
  content: {
    'application/json': {
      schema: resolver(v.object({ href: HrefConversationSchema, id: ConversationIdSchema })),
    },
  },
  description: 'Create / Update Conversation Response Payload Object',
}
export const SuccessEmptyJSONResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(v.object({}), v.description('Empty JSON payload'), v.metadata({ examples: [{}] })),
      ),
    },
  },
  description: 'Success response with empty JSON',
}
