import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const HrefConversationSchema = type('string.url')
  .describe('A link towards a conversation included in Conversation API')
  .configure({ ref: 'href_conversation' })

export type HrefConversation = typeof HrefConversationSchema.infer

export const LinksConversationSchema = type({
  'self?': type({ 'href?': HrefConversationSchema }),
}).configure({ ref: '_links_conversation' })

export type LinksConversation = typeof LinksConversationSchema.infer

export const HrefConversationsListSchema = type('string.url')
  .describe('A link towards a conversations list included in Conversation API')
  .configure({ ref: 'href_conversations_list' })

export type HrefConversationsList = typeof HrefConversationsListSchema.infer

export const LinksConversationsListSchema = type({
  self: type({ href: HrefConversationsListSchema }),
})
  .describe(
    'A series of links between resources in this API in the http://stateless.co/hal_specification.html.',
  )
  .configure({ ref: '_links_conversations_list' })

export type LinksConversationsList = typeof LinksConversationsListSchema.infer

export const ActionSchema = type("'start' | 'stop'")
  .describe('Recording Action')
  .configure({ ref: 'action' })

export type Action = typeof ActionSchema.infer

export const LegIdSchema = type('string')
  .describe('The id of the leg. rtc_id and call_id are leg id')
  .configure({ ref: 'leg_id' })

export type LegId = typeof LegIdSchema.infer

export const ChannelTypeSchema = type("'app' | 'phone' | 'sip' | 'websocket' | 'vbc'")
  .describe('Channel type')
  .configure({ ref: 'channel_type' })

export type ChannelType = typeof ChannelTypeSchema.infer

export const ChannelSchema = type({
  'from?': type(
    type(
      type(
        type(
          type({
            type: type('string').describe('The type of connection. Must be `app`'),
            user: type('string').describe('The username to connect to'),
          }).describe('Connect to an App User'),
        ).or(
          type({
            number: type('string')
              .and(/\d{7,15}/)
              .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
              .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
              .describe('The phone number to connect to'),
            type: type('string').describe('The type of connection. Must be `phone`'),
          }).describe('Connect to a Phone (PSTN) number'),
        ),
      ).or(
        type({
          type: type('string').describe('The type of connection. Must be `sip`'),
          'uri?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('The SIP URI to connect to'),
        }).describe('Connect to a SIP Endpoint'),
      ),
    ).or(
      type({
        'content-type': "'audio/l16;rate=8000' | 'audio/l16;rate=16000'",
        'headers?': type({
          'customer_id?': type('string').describe(
            'This is an example header. You can provide any headers you may need',
          ),
        }).describe('Details of the Websocket you want to connect to'),
        type: type('string').describe('The type of connection. Must be `websocket`'),
        'uri?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }).describe('Connect to a Websocket'),
    ),
  ).or(
    type({
      extension: 'string',
      type: type('string').describe('The type of connection. Must be `vbc`'),
    }).describe('Connect to a VBC extension'),
  ),
  'leg_id?': LegIdSchema,
  'leg_ids?': type(type({ 'leg_id?': LegIdSchema }))
    .array()
    .describe(
      'Leg ids associated with this Channel. The first item in the array represents the main active Leg. The second item, if exists, represents a screen-share Leg.',
    ),
  'to?': type(
    type(
      type(
        type('unknown').or(
          type({
            'dtmfAnswer?': type('string').describe(
              'Provide [DTMF digits](https://developer.nexmo.com/voice/voice-api/guides/dtmf) to send when the call is answered',
            ),
            number: 'unknown',
            type: type('string').describe('The type of connection. Must be `phone`'),
          }).describe('Connect to a Phone (PSTN) number'),
        ),
      ).or('unknown'),
    ).or('unknown'),
  ).or('unknown'),
  'type?': ChannelTypeSchema,
})
  .describe(
    'A user who joins a conversation as a member can have one channel per membership type. Channels can be `app`, `phone`, `sip`, `websocket`, or `vbc`',
  )
  .configure({ ref: 'channel' })

export type Channel = typeof ChannelSchema.infer

export const ChannelNumberSchema = type('string')
  .describe('this can be a phone number or a random string')
  .configure({ ref: 'channel_number' })

export type ChannelNumber = typeof ChannelNumberSchema.infer

export const ConversationIdSchema = type('string')
  .describe('The unique identifier for this conversation')
  .configure({ ref: 'conversation_id' })

export type ConversationId = typeof ConversationIdSchema.infer

export const ConversationPropertiesSchema = type({
  'ttl?': type('number').describe(
    'Time to leave. After how many seconds an empty conversation is deleted.',
  ),
})
  .describe('Conversation properties')
  .configure({ ref: 'conversation_properties' })

export type ConversationProperties = typeof ConversationPropertiesSchema.infer

export const DisplayNameSchema = type('string')
  .describe('The display name for the conversation. It does not have to be unique')
  .configure({ ref: 'display_name' })

export type DisplayName = typeof DisplayNameSchema.infer

export const DisplayNameUserSchema = type('string')
  .describe('A string to be displayed as user name. It does not need to be unique')
  .configure({ ref: 'display_name_user' })

export type DisplayNameUser = typeof DisplayNameUserSchema.infer

export const EventBodySchema = type({}).describe('Event Body').configure({ ref: 'event_body' })

export type EventBody = typeof EventBodySchema.infer

export const EventIdSchema = type('string')
  .describe('Event id. This is a progressive integer')
  .configure({ ref: 'event_id' })

export type EventId = typeof EventIdSchema.infer

export const EventMethodSchema = type('string')
  .describe('The HTTP method used to send event information to event_url.')
  .configure({ ref: 'event_method' })

export type EventMethod = typeof EventMethodSchema.infer

export const MemberIdSchema = type('string').describe('Member ID').configure({ ref: 'member_id' })

export type MemberId = typeof MemberIdSchema.infer

export const HrefEventSchema = type('string.url')
  .describe('A link towards a conversation event included in Conversation API')
  .configure({ ref: 'href_event' })

export type HrefEvent = typeof HrefEventSchema.infer

export const MemberStateSchema = type("'invited' | 'joined' | 'left' | 'unknown'")
  .describe(
    'The state that the member is in. Possible values are `invited`, `joined`, `left`, or `unknown`',
  )
  .configure({ ref: 'member_state' })

export type MemberState = typeof MemberStateSchema.infer

export const TimestampCreatedSchema = type('string')
  .describe('Time of creation')
  .configure({ ref: 'timestamp_created' })

export type TimestampCreated = typeof TimestampCreatedSchema.infer

export const EventTypeSchema = type('string')
  .describe('Event type')
  .configure({ ref: 'event_type' })

export type EventType = typeof EventTypeSchema.infer

export const EventRetrievedSchema = type({
  body: EventBodySchema,
  'from?': MemberIdSchema,
  href: HrefEventSchema,
  id: EventIdSchema,
  'state?': MemberStateSchema,
  timestamp: TimestampCreatedSchema,
  'to?': MemberIdSchema,
  type: EventTypeSchema,
})
  .describe('Retrieve Events Response Payload Object Item')
  .configure({ ref: 'event_retrieved' })

export type EventRetrieved = typeof EventRetrievedSchema.infer

export const EventUrlSchema = type('string.url[]')
  .describe('The webhook endpoint where recording progress events are sent to.')
  .configure({ ref: 'event_url' })

export type EventUrl = typeof EventUrlSchema.infer

export const FormatSchema = type("'mp3' | 'wav'")
  .describe('Record the Conversation in a specific format.')
  .configure({ ref: 'format' })

export type Format = typeof FormatSchema.infer

export const HrefSchema = type('string.url')
  .describe('A link towards a resources included in Conversation API')
  .configure({ ref: 'href' })

export type Href = typeof HrefSchema.infer

export const HrefMemberSchema = type('string.url')
  .describe('A link towards a member included in Conversation API')
  .configure({ ref: 'href_member' })

export type HrefMember = typeof HrefMemberSchema.infer

export const HrefRtcSchema = type('string.url')
  .describe('A link towards a rtc (leg) included in Conversation API')
  .configure({ ref: 'href_rtc' })

export type HrefRtc = typeof HrefRtcSchema.infer

export const HrefUserSchema = type('string.url')
  .describe('A link towards a user included in Conversation API')
  .configure({ ref: 'href_user' })

export type HrefUser = typeof HrefUserSchema.infer

export const ImageUrlSchema = type('string.url')
  .describe("A link to an image for conversations' and users' avatars")
  .configure({ ref: 'image_url' })

export type ImageUrl = typeof ImageUrlSchema.infer

export const UserIdSchema = type('string').describe('User ID').configure({ ref: 'user_id' })

export type UserId = typeof UserIdSchema.infer

export const InitiatorSchema = type({
  'joined?': type({
    'isSystem?': type('boolean').describe(
      '`true` if the user was invited by an admin JWT. `user_id` and `member_id` will not exist if `true`',
    ),
    'member_id?': MemberIdSchema,
    'user_id?': UserIdSchema,
  }),
}).configure({ ref: 'initiator' })

export type Initiator = typeof InitiatorSchema.infer

export const KnockerIdSchema = type('string')
  .describe('Knocker ID. A knocker is a pre-member of a conversation who does not exist yet')
  .configure({ ref: 'knocker_id' })

export type KnockerId = typeof KnockerIdSchema.infer

export const LegStateSchema = type("'terminated'")
  .describe('Leg Status')
  .configure({ ref: 'leg_state' })

export type LegState = typeof LegStateSchema.infer

export const MediaSchema = type({}).describe('Media Object').configure({ ref: 'media' })

export type Media = typeof MediaSchema.infer

export const MemberActionSchema = type("'invite' | 'join'")
  .describe('Invite or join a member to a conversation')
  .configure({ ref: 'member_action' })

export type MemberAction = typeof MemberActionSchema.infer

export const MemberIdInvitingSchema = type('string')
  .describe('Member ID of the member that sends the invitation')
  .configure({ ref: 'member_id_inviting' })

export type MemberIdInviting = typeof MemberIdInvitingSchema.infer

export const NameSchema = type('string').describe('Unique name').configure({ ref: 'name' })

export type Name = typeof NameSchema.infer

export const NameConversationSchema = type('string')
  .describe('Unique name for a conversation')
  .configure({ ref: 'name_conversation' })

export type NameConversation = typeof NameConversationSchema.infer

export const NameUserSchema = type('string')
  .describe('Unique name for a user')
  .configure({ ref: 'name_user' })

export type NameUser = typeof NameUserSchema.infer

export const PageSizeSchema = type('number >= 1 & number <= 100')
  .describe('The amount of records returned in this response')
  .configure({ ref: 'page_size' })

export type PageSize = typeof PageSizeSchema.infer

export const RecordIndexSchema = type('number >= 0')
  .describe(
    'Return `page_size` amount of conversations from this index in the response. That is, if your request returns 300 conversations, set `record_index` to 5 in order to return conversations 50 to 59. The default value is 0. That is, the first `page_size` calls.',
  )
  .configure({ ref: 'record_index' })

export type RecordIndex = typeof RecordIndexSchema.infer

export const SplitSchema = type('string')
  .describe('Record the sent and received audio in separate channels of a stereo recording')
  .configure({ ref: 'split' })

export type Split = typeof SplitSchema.infer

export const TimestampSchema = type('string').describe('Timestamp').configure({ ref: 'timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const TimestampDestroyedSchema = type('string')
  .describe('Time of last update')
  .configure({ ref: 'timestamp_destroyed' })

export type TimestampDestroyed = typeof TimestampDestroyedSchema.infer

export const TimestampLegEndTimeSchema = type('string')
  .describe('Time of leg end')
  .configure({ ref: 'timestamp_leg_end_time' })

export type TimestampLegEndTime = typeof TimestampLegEndTimeSchema.infer

export const TimestampLegStartTimeSchema = type('string')
  .describe('Time of leg start')
  .configure({ ref: 'timestamp_leg_start_time' })

export type TimestampLegStartTime = typeof TimestampLegStartTimeSchema.infer

export const TimestampObjLegSchema = type({
  'end?': TimestampSchema,
  'request?': TimestampSchema,
  'start?': TimestampCreatedSchema,
}).configure({ ref: 'timestamp_obj_leg' })

export type TimestampObjLeg = typeof TimestampObjLegSchema.infer

export const TimestampUpdatedSchema = type('string')
  .describe('Time of last update')
  .configure({ ref: 'timestamp_updated' })

export type TimestampUpdated = typeof TimestampUpdatedSchema.infer

export const TimestampResConversationSchema = type({
  'created?': TimestampCreatedSchema,
  'destroyed?': TimestampDestroyedSchema,
  'updated?': TimestampUpdatedSchema,
}).configure({ ref: 'timestamp_res_conversation' })

export type TimestampResConversation = typeof TimestampResConversationSchema.infer

export const TimestampResEventSchema = type('string')
  .describe('Time of event creation')
  .configure({ ref: 'timestamp_res_event' })

export type TimestampResEvent = typeof TimestampResEventSchema.infer

export const TimestampResMemberSchema = type({
  'invited?': TimestampSchema,
  'joined?': TimestampSchema,
  'left?': TimestampSchema,
}).configure({ ref: 'timestamp_res_member' })

export type TimestampResMember = typeof TimestampResMemberSchema.infer

export const UserIdOrUserNameSchema = type('string')
  .describe('user name or user id of the inviter')
  .configure({ ref: 'user_id_or_user_name' })

export type UserIdOrUserName = typeof UserIdOrUserNameSchema.infer

export const ConversationIdParamsSchema = resolver(type('string'))
export const DateEndParamsSchema = resolver(type('string'))
export const DateStartParamsSchema = resolver(type('string'))
export const EventIdParamsSchema = resolver(type('string'))
export const LegIdParamsSchema = resolver(type('string'))
export const MemberIdParamsSchema = resolver(type('string'))
export const OrderParamsSchema = resolver(type("'asc' | 'desc' | 'ASC' | 'DESC'"))
export const PageSizeParamsSchema = resolver(PageSizeSchema)
export const RecordIndexParamsSchema = resolver(RecordIndexSchema)
export const UserIdParamsSchema = resolver(type('string'))

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const ConversationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'display_name?': DisplayNameSchema,
          'image_url?': ImageUrlSchema,
          'name?': NameConversationSchema,
          'properties?': ConversationPropertiesSchema,
        }),
      ),
    },
  },
  description: 'Conversation Request Payload Object',
}
export const EmptyBodyRequestBody = {
  content: { 'application/json': { schema: resolver(type({})) } },
  description: 'Conversation Request Payload Object',
  required: true,
}
export const RecordConversationRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          action: ActionSchema,
          'event_method?': EventMethodSchema,
          'event_url?': EventUrlSchema,
          'format?': FormatSchema,
          'split?': SplitSchema,
        }),
      ),
    },
  },
  description: 'Record Conversation Request Payload Object',
}

export const ConversationLiteResponse = {
  content: {
    'application/json': {
      schema: resolver(type({ href: HrefConversationSchema, id: ConversationIdSchema })),
    },
  },
  description: 'Create / Update Conversation Response Payload Object',
}
export const SuccessEmptyJSONResponse = {
  content: { 'application/json': { schema: resolver(type({}).describe('Empty JSON payload')) } },
  description: 'Success response with empty JSON',
}
