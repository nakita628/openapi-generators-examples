import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const HrefConversationSchema = z
  .url()
  .meta({
    description: 'A link towards a conversation included in Conversation API',
    examples: ['https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391'],
  })
  .meta({ ref: 'href_conversation' })

export type HrefConversation = z.infer<typeof HrefConversationSchema>

export const LinksConversationSchema = z
  .object({ self: z.object({ href: HrefConversationSchema.exactOptional() }).exactOptional() })
  .meta({ ref: '_links_conversation' })

export type LinksConversation = z.infer<typeof LinksConversationSchema>

export const HrefConversationsListSchema = z
  .url()
  .meta({
    description: 'A link towards a conversations list included in Conversation API',
    examples: ['https://api.nexmo.com/v0.1/conversations?page_size=2&record_index=10&'],
  })
  .meta({ ref: 'href_conversations_list' })

export type HrefConversationsList = z.infer<typeof HrefConversationsListSchema>

export const LinksConversationsListSchema = z
  .object({ self: z.object({ href: HrefConversationsListSchema }) })
  .meta({
    description:
      'A series of links between resources in this API in the http://stateless.co/hal_specification.html.',
  })
  .meta({ ref: '_links_conversations_list' })

export type LinksConversationsList = z.infer<typeof LinksConversationsListSchema>

export const ActionSchema = z
  .enum(['start', 'stop'])
  .meta({ description: 'Recording Action', examples: ['start'] })
  .meta({ ref: 'action' })

export type Action = z.infer<typeof ActionSchema>

export const LegIdSchema = z
  .string()
  .meta({
    description: 'The id of the leg. rtc_id and call_id are leg id',
    examples: ['a595959595959595995'],
  })
  .meta({ ref: 'leg_id' })

export type LegId = z.infer<typeof LegIdSchema>

export const ChannelTypeSchema = z
  .enum(['app', 'phone', 'sip', 'websocket', 'vbc'])
  .meta({ description: 'Channel type', examples: ['phone'] })
  .meta({ ref: 'channel_type' })

export type ChannelType = z.infer<typeof ChannelTypeSchema>

export const ChannelSchema = z
  .object({
    from: z
      .xor([
        z
          .object({
            type: z
              .string()
              .meta({ description: 'The type of connection. Must be `app`', examples: ['app'] }),
            user: z
              .string()
              .meta({ description: 'The username to connect to', examples: ['jamie'] }),
          })
          .meta({ description: 'Connect to an App User' }),
        z
          .object({
            number: z
              .string()
              .regex(/\d{7,15}/)
              .min(7)
              .max(15)
              .meta({ description: 'The phone number to connect to', examples: ['14155550100'] }),
            type: z
              .string()
              .meta({
                description: 'The type of connection. Must be `phone`',
                examples: ['phone'],
              }),
          })
          .meta({ description: 'Connect to a Phone (PSTN) number' }),
        z
          .object({
            type: z
              .string()
              .meta({ description: 'The type of connection. Must be `sip`', examples: ['sip'] }),
            uri: z
              .string()
              .min(1)
              .max(50)
              .meta({
                description: 'The SIP URI to connect to',
                examples: ['sip:rebekka@sip.example.com'],
              })
              .exactOptional(),
          })
          .meta({ description: 'Connect to a SIP Endpoint' }),
        z
          .object({
            'content-type': z
              .enum(['audio/l16;rate=8000', 'audio/l16;rate=16000'])
              .meta({ examples: ['audio/l16;rate=16000'] }),
            headers: z
              .object({
                customer_id: z
                  .string()
                  .meta({
                    description:
                      'This is an example header. You can provide any headers you may need',
                    examples: ['ABC123'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Details of the Websocket you want to connect to' })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description: 'The type of connection. Must be `websocket`',
                examples: ['websocket'],
              }),
            uri: z
              .string()
              .min(1)
              .max(50)
              .meta({ examples: ['wss://example.com/socket'] })
              .exactOptional(),
          })
          .meta({ description: 'Connect to a Websocket' }),
        z
          .object({
            extension: z.string().meta({ examples: ['1234'] }),
            type: z
              .string()
              .meta({ description: 'The type of connection. Must be `vbc`', examples: ['vbc'] }),
          })
          .meta({ description: 'Connect to a VBC extension' }),
      ])
      .exactOptional(),
    leg_id: LegIdSchema.exactOptional(),
    leg_ids: z
      .array(z.object({ leg_id: LegIdSchema.exactOptional() }))
      .meta({
        description:
          'Leg ids associated with this Channel. The first item in the array represents the main active Leg. The second item, if exists, represents a screen-share Leg.',
      })
      .exactOptional(),
    to: z
      .xor([
        z.unknown(),
        z
          .object({
            dtmfAnswer: z
              .string()
              .meta({
                description:
                  'Provide [DTMF digits](https://developer.nexmo.com/voice/voice-api/guides/dtmf) to send when the call is answered',
                examples: ['p*123#'],
              })
              .exactOptional(),
            number: z.unknown(),
            type: z
              .string()
              .meta({
                description: 'The type of connection. Must be `phone`',
                examples: ['phone'],
              }),
          })
          .meta({ description: 'Connect to a Phone (PSTN) number' }),
        z.unknown(),
        z.unknown(),
        z.unknown(),
      ])
      .exactOptional(),
    type: ChannelTypeSchema.exactOptional(),
  })
  .meta({
    description:
      'A user who joins a conversation as a member can have one channel per membership type. Channels can be `app`, `phone`, `sip`, `websocket`, or `vbc`',
  })
  .meta({ ref: 'channel' })

export type Channel = z.infer<typeof ChannelSchema>

export const ChannelNumberSchema = z
  .string()
  .meta({
    description: 'this can be a phone number or a random string',
    examples: ['a447700900585'],
  })
  .meta({ ref: 'channel_number' })

export type ChannelNumber = z.infer<typeof ChannelNumberSchema>

export const ConversationIdSchema = z
  .string()
  .meta({
    description: 'The unique identifier for this conversation',
    examples: ['CON-63f61863-4a51-4f6b-86e1-46edebio0391'],
  })
  .meta({ ref: 'conversation_id' })

export type ConversationId = z.infer<typeof ConversationIdSchema>

export const ConversationPropertiesSchema = z
  .object({
    ttl: z
      .number()
      .meta({
        description: 'Time to leave. After how many seconds an empty conversation is deleted.',
        examples: [60],
      })
      .exactOptional(),
  })
  .meta({ description: 'Conversation properties' })
  .meta({ ref: 'conversation_properties' })

export type ConversationProperties = z.infer<typeof ConversationPropertiesSchema>

export const DisplayNameSchema = z
  .string()
  .meta({
    description: 'The display name for the conversation. It does not have to be unique',
    examples: ['Customer Chat'],
  })
  .meta({ ref: 'display_name' })

export type DisplayName = z.infer<typeof DisplayNameSchema>

export const DisplayNameUserSchema = z
  .string()
  .meta({
    description: 'A string to be displayed as user name. It does not need to be unique',
    examples: ['My User Name'],
  })
  .meta({ ref: 'display_name_user' })

export type DisplayNameUser = z.infer<typeof DisplayNameUserSchema>

export const EventBodySchema = z
  .object({})
  .meta({ description: 'Event Body', examples: [{ text: 'My Text' }] })
  .meta({ ref: 'event_body' })

export type EventBody = z.infer<typeof EventBodySchema>

export const EventIdSchema = z
  .string()
  .meta({ description: 'Event id. This is a progressive integer', examples: ['5'] })
  .meta({ ref: 'event_id' })

export type EventId = z.infer<typeof EventIdSchema>

export const EventMethodSchema = z
  .string()
  .default('POST')
  .meta({
    description: 'The HTTP method used to send event information to event_url.',
    examples: ['POST'],
  })
  .meta({ ref: 'event_method' })

export type EventMethod = z.infer<typeof EventMethodSchema>

export const MemberIdSchema = z
  .string()
  .meta({ description: 'Member ID', examples: ['MEM-63f61863-4a51-4f6b-86e1-46edebio0391'] })
  .meta({ ref: 'member_id' })

export type MemberId = z.infer<typeof MemberIdSchema>

export const HrefEventSchema = z
  .url()
  .meta({
    description: 'A link towards a conversation event included in Conversation API',
    examples: [
      'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391/events/1',
    ],
  })
  .meta({ ref: 'href_event' })

export type HrefEvent = z.infer<typeof HrefEventSchema>

export const MemberStateSchema = z
  .enum(['invited', 'joined', 'left', 'unknown'])
  .meta({
    description:
      'The state that the member is in. Possible values are `invited`, `joined`, `left`, or `unknown`',
    examples: ['invited'],
  })
  .meta({ ref: 'member_state' })

export type MemberState = z.infer<typeof MemberStateSchema>

export const TimestampCreatedSchema = z
  .string()
  .meta({ description: 'Time of creation', examples: ['2020-01-01T14:00:00.00Z'] })
  .meta({ ref: 'timestamp_created' })

export type TimestampCreated = z.infer<typeof TimestampCreatedSchema>

export const EventTypeSchema = z
  .string()
  .meta({ description: 'Event type', examples: ['text'] })
  .meta({ ref: 'event_type' })

export type EventType = z.infer<typeof EventTypeSchema>

export const EventRetrievedSchema = z
  .object({
    body: EventBodySchema,
    from: MemberIdSchema.exactOptional(),
    href: HrefEventSchema,
    id: EventIdSchema,
    state: MemberStateSchema.exactOptional(),
    timestamp: TimestampCreatedSchema,
    to: MemberIdSchema.exactOptional(),
    type: EventTypeSchema,
  })
  .meta({ description: 'Retrieve Events Response Payload Object Item' })
  .meta({ ref: 'event_retrieved' })

export type EventRetrieved = z.infer<typeof EventRetrievedSchema>

export const EventUrlSchema = z
  .array(z.url())
  .meta({
    description: 'The webhook endpoint where recording progress events are sent to.',
    examples: [['https://example.com/event']],
  })
  .meta({ ref: 'event_url' })

export type EventUrl = z.infer<typeof EventUrlSchema>

export const FormatSchema = z
  .enum(['mp3', 'wav'])
  .default('mp3')
  .meta({ description: 'Record the Conversation in a specific format.', examples: ['mp3'] })
  .meta({ ref: 'format' })

export type Format = z.infer<typeof FormatSchema>

export const HrefSchema = z
  .url()
  .meta({
    description: 'A link towards a resources included in Conversation API',
    examples: ['https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391'],
  })
  .meta({ ref: 'href' })

export type Href = z.infer<typeof HrefSchema>

export const HrefMemberSchema = z
  .url()
  .meta({
    description: 'A link towards a member included in Conversation API',
    examples: [
      'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391/members/MEM-63f61863-4a51-4f6b-86e1-46edebio0391',
    ],
  })
  .meta({ ref: 'href_member' })

export type HrefMember = z.infer<typeof HrefMemberSchema>

export const HrefRtcSchema = z
  .url()
  .meta({
    description: 'A link towards a rtc (leg) included in Conversation API',
    examples: [
      'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391/rtc/7777777777777',
    ],
  })
  .meta({ ref: 'href_rtc' })

export type HrefRtc = z.infer<typeof HrefRtcSchema>

export const HrefUserSchema = z
  .url()
  .meta({
    description: 'A link towards a user included in Conversation API',
    examples: ['https://api.nexmo.com/v0.1/users/USR-63f61863-4a51-4f6b-86e1-46edebio0391'],
  })
  .meta({ ref: 'href_user' })

export type HrefUser = z.infer<typeof HrefUserSchema>

export const ImageUrlSchema = z
  .url()
  .meta({
    description: "A link to an image for conversations' and users' avatars",
    examples: ['https://example.com/image.png'],
  })
  .meta({ ref: 'image_url' })

export type ImageUrl = z.infer<typeof ImageUrlSchema>

export const UserIdSchema = z
  .string()
  .meta({ description: 'User ID', examples: ['USR-63f61863-4a51-4f6b-86e1-46edebio0391'] })
  .meta({ ref: 'user_id' })

export type UserId = z.infer<typeof UserIdSchema>

export const InitiatorSchema = z
  .object({
    joined: z
      .object({
        isSystem: z
          .boolean()
          .meta({
            description:
              '`true` if the user was invited by an admin JWT. `user_id` and `member_id` will not exist if `true`',
          })
          .exactOptional(),
        member_id: MemberIdSchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'initiator' })

export type Initiator = z.infer<typeof InitiatorSchema>

export const KnockerIdSchema = z
  .string()
  .meta({
    description: 'Knocker ID. A knocker is a pre-member of a conversation who does not exist yet',
    examples: ['a972836a-450f-35fa-156c-52a2ab5b7d25'],
  })
  .meta({ ref: 'knocker_id' })

export type KnockerId = z.infer<typeof KnockerIdSchema>

export const LegStateSchema = z
  .literal('terminated')
  .meta({ description: 'Leg Status', examples: ['terminated'] })
  .meta({ ref: 'leg_state' })

export type LegState = z.infer<typeof LegStateSchema>

export const MediaSchema = z
  .object({})
  .meta({
    description: 'Media Object',
    examples: [{ audio_settings: { earmuffed: false, enabled: false, muted: false } }],
  })
  .meta({ ref: 'media' })

export type Media = z.infer<typeof MediaSchema>

export const MemberActionSchema = z
  .enum(['invite', 'join'])
  .meta({ description: 'Invite or join a member to a conversation', examples: ['join'] })
  .meta({ ref: 'member_action' })

export type MemberAction = z.infer<typeof MemberActionSchema>

export const MemberIdInvitingSchema = z
  .string()
  .meta({
    description: 'Member ID of the member that sends the invitation',
    examples: ['MEM-63f61863-4a51-4f6b-86e1-46edebio0391'],
  })
  .meta({ ref: 'member_id_inviting' })

export type MemberIdInviting = z.infer<typeof MemberIdInvitingSchema>

export const NameSchema = z
  .string()
  .meta({ description: 'Unique name', examples: ['my_unique_name'] })
  .meta({ ref: 'name' })

export type Name = z.infer<typeof NameSchema>

export const NameConversationSchema = z
  .string()
  .meta({ description: 'Unique name for a conversation', examples: ['customer_chat'] })
  .meta({ ref: 'name_conversation' })

export type NameConversation = z.infer<typeof NameConversationSchema>

export const NameUserSchema = z
  .string()
  .meta({ description: 'Unique name for a user', examples: ['my_user_name'] })
  .meta({ ref: 'name_user' })

export type NameUser = z.infer<typeof NameUserSchema>

export const PageSizeSchema = z
  .number()
  .min(1)
  .max(100)
  .default(10)
  .meta({ description: 'The amount of records returned in this response', examples: [50] })
  .meta({ ref: 'page_size' })

export type PageSize = z.infer<typeof PageSizeSchema>

export const RecordIndexSchema = z
  .number()
  .min(0)
  .default(0)
  .meta({
    description:
      'Return `page_size` amount of conversations from this index in the response. That is, if your request returns 300 conversations, set `record_index` to 5 in order to return conversations 50 to 59. The default value is 0. That is, the first `page_size` calls.',
    examples: [0],
  })
  .meta({ ref: 'record_index' })

export type RecordIndex = z.infer<typeof RecordIndexSchema>

export const SplitSchema = z
  .string()
  .default('conversation')
  .meta({
    description: 'Record the sent and received audio in separate channels of a stereo recording',
    examples: ['conversation'],
  })
  .meta({ ref: 'split' })

export type Split = z.infer<typeof SplitSchema>

export const TimestampSchema = z
  .string()
  .meta({ description: 'Timestamp', examples: ['2020-01-01T14:00:00.00Z'] })
  .meta({ ref: 'timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const TimestampDestroyedSchema = z
  .string()
  .meta({ description: 'Time of last update', examples: ['2020-01-01T14:20:00.00Z'] })
  .meta({ ref: 'timestamp_destroyed' })

export type TimestampDestroyed = z.infer<typeof TimestampDestroyedSchema>

export const TimestampLegEndTimeSchema = z
  .string()
  .meta({ description: 'Time of leg end', examples: ['2020-01-01T14:00:00.00Z'] })
  .meta({ ref: 'timestamp_leg_end_time' })

export type TimestampLegEndTime = z.infer<typeof TimestampLegEndTimeSchema>

export const TimestampLegStartTimeSchema = z
  .string()
  .meta({ description: 'Time of leg start', examples: ['2020-01-01T14:00:00.00Z'] })
  .meta({ ref: 'timestamp_leg_start_time' })

export type TimestampLegStartTime = z.infer<typeof TimestampLegStartTimeSchema>

export const TimestampObjLegSchema = z
  .object({
    end: TimestampSchema.exactOptional(),
    request: TimestampSchema.exactOptional(),
    start: TimestampCreatedSchema.exactOptional(),
  })
  .meta({ ref: 'timestamp_obj_leg' })

export type TimestampObjLeg = z.infer<typeof TimestampObjLegSchema>

export const TimestampUpdatedSchema = z
  .string()
  .meta({ description: 'Time of last update', examples: ['2020-01-01T14:05:00.00Z'] })
  .meta({ ref: 'timestamp_updated' })

export type TimestampUpdated = z.infer<typeof TimestampUpdatedSchema>

export const TimestampResConversationSchema = z
  .object({
    created: TimestampCreatedSchema.exactOptional(),
    destroyed: TimestampDestroyedSchema.exactOptional(),
    updated: TimestampUpdatedSchema.exactOptional(),
  })
  .meta({ ref: 'timestamp_res_conversation' })

export type TimestampResConversation = z.infer<typeof TimestampResConversationSchema>

export const TimestampResEventSchema = z
  .string()
  .meta({ description: 'Time of event creation', examples: ['2020-01-01T14:00:00.00Z'] })
  .meta({ ref: 'timestamp_res_event' })

export type TimestampResEvent = z.infer<typeof TimestampResEventSchema>

export const TimestampResMemberSchema = z
  .object({
    invited: TimestampSchema.exactOptional(),
    joined: TimestampSchema.exactOptional(),
    left: TimestampSchema.exactOptional(),
  })
  .meta({ ref: 'timestamp_res_member' })

export type TimestampResMember = z.infer<typeof TimestampResMemberSchema>

export const UserIdOrUserNameSchema = z
  .string()
  .meta({
    description: 'user name or user id of the inviter',
    examples: ['someone_else_user_name'],
  })
  .meta({ ref: 'user_id_or_user_name' })

export type UserIdOrUserName = z.infer<typeof UserIdOrUserNameSchema>

export const ConversationIdParamsSchema = resolver(z.string())
export const DateEndParamsSchema = resolver(z.string().meta({ examples: ['2018-01-01 12:00:00'] }))
export const DateStartParamsSchema = resolver(
  z.string().meta({ examples: ['2018-01-01 10:00:00'] }),
)
export const EventIdParamsSchema = resolver(z.string())
export const LegIdParamsSchema = resolver(z.string())
export const MemberIdParamsSchema = resolver(z.string())
export const OrderParamsSchema = resolver(z.enum(['asc', 'desc', 'ASC', 'DESC']).default('asc'))
export const PageSizeParamsSchema = resolver(PageSizeSchema)
export const RecordIndexParamsSchema = resolver(RecordIndexSchema)
export const UserIdParamsSchema = resolver(z.string())

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const ConversationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          display_name: DisplayNameSchema.exactOptional(),
          image_url: ImageUrlSchema.exactOptional(),
          name: NameConversationSchema.exactOptional(),
          properties: ConversationPropertiesSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Conversation Request Payload Object',
}
export const EmptyBodyRequestBody = {
  content: { 'application/json': { schema: resolver(z.object({}).meta({ examples: [{}] })) } },
  description: 'Conversation Request Payload Object',
  required: true,
}
export const RecordConversationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          action: ActionSchema,
          event_method: EventMethodSchema.exactOptional(),
          event_url: EventUrlSchema.exactOptional(),
          format: FormatSchema.exactOptional(),
          split: SplitSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Record Conversation Request Payload Object',
}

export const ConversationLiteResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ href: HrefConversationSchema, id: ConversationIdSchema })),
    },
  },
  description: 'Create / Update Conversation Response Payload Object',
}
export const SuccessEmptyJSONResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({}).meta({ description: 'Empty JSON payload', examples: [{}] })),
    },
  },
  description: 'Success response with empty JSON',
}
