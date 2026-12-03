import { type } from 'arktype'

export const HrefConversationSchema = type('string.url').describe(
  'A link towards a conversation included in Conversation API',
)

export type HrefConversation = typeof HrefConversationSchema.infer

export const LinksConversationSchema = type({ 'self?': type({ 'href?': HrefConversationSchema }) })

export type LinksConversation = typeof LinksConversationSchema.infer

export const HrefConversationsListSchema = type('string.url').describe(
  'A link towards a conversations list included in Conversation API',
)

export type HrefConversationsList = typeof HrefConversationsListSchema.infer

export const LinksConversationsListSchema = type({
  self: type({ href: HrefConversationsListSchema }),
}).describe(
  'A series of links between resources in this API in the http://stateless.co/hal_specification.html.',
)

export type LinksConversationsList = typeof LinksConversationsListSchema.infer

export const ActionSchema = type("'start' | 'stop'").describe('Recording Action')

export type Action = typeof ActionSchema.infer

export const LegIdSchema = type('string').describe(
  'The id of the leg. rtc_id and call_id are leg id',
)

export type LegId = typeof LegIdSchema.infer

export const ChannelTypeSchema = type("'app' | 'phone' | 'sip' | 'websocket' | 'vbc'").describe(
  'Channel type',
)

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
}).describe(
  'A user who joins a conversation as a member can have one channel per membership type. Channels can be `app`, `phone`, `sip`, `websocket`, or `vbc`',
)

export type Channel = typeof ChannelSchema.infer

export const ChannelNumberSchema = type('string').describe(
  'this can be a phone number or a random string',
)

export type ChannelNumber = typeof ChannelNumberSchema.infer

export const ConversationIdSchema = type('string').describe(
  'The unique identifier for this conversation',
)

export type ConversationId = typeof ConversationIdSchema.infer

export const ConversationPropertiesSchema = type({
  'ttl?': type('number').describe(
    'Time to leave. After how many seconds an empty conversation is deleted.',
  ),
}).describe('Conversation properties')

export type ConversationProperties = typeof ConversationPropertiesSchema.infer

export const DisplayNameSchema = type('string').describe(
  'The display name for the conversation. It does not have to be unique',
)

export type DisplayName = typeof DisplayNameSchema.infer

export const DisplayNameUserSchema = type('string').describe(
  'A string to be displayed as user name. It does not need to be unique',
)

export type DisplayNameUser = typeof DisplayNameUserSchema.infer

export const EventBodySchema = type({}).describe('Event Body')

export type EventBody = typeof EventBodySchema.infer

export const EventIdSchema = type('string').describe('Event id. This is a progressive integer')

export type EventId = typeof EventIdSchema.infer

export const EventMethodSchema = type('string').describe(
  'The HTTP method used to send event information to event_url.',
)

export type EventMethod = typeof EventMethodSchema.infer

export const MemberIdSchema = type('string').describe('Member ID')

export type MemberId = typeof MemberIdSchema.infer

export const HrefEventSchema = type('string.url').describe(
  'A link towards a conversation event included in Conversation API',
)

export type HrefEvent = typeof HrefEventSchema.infer

export const MemberStateSchema = type("'invited' | 'joined' | 'left' | 'unknown'").describe(
  'The state that the member is in. Possible values are `invited`, `joined`, `left`, or `unknown`',
)

export type MemberState = typeof MemberStateSchema.infer

export const TimestampCreatedSchema = type('string').describe('Time of creation')

export type TimestampCreated = typeof TimestampCreatedSchema.infer

export const EventTypeSchema = type('string').describe('Event type')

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
}).describe('Retrieve Events Response Payload Object Item')

export type EventRetrieved = typeof EventRetrievedSchema.infer

export const EventUrlSchema = type('string.url[]').describe(
  'The webhook endpoint where recording progress events are sent to.',
)

export type EventUrl = typeof EventUrlSchema.infer

export const FormatSchema = type("'mp3' | 'wav'").describe(
  'Record the Conversation in a specific format.',
)

export type Format = typeof FormatSchema.infer

export const HrefSchema = type('string.url').describe(
  'A link towards a resources included in Conversation API',
)

export type Href = typeof HrefSchema.infer

export const HrefMemberSchema = type('string.url').describe(
  'A link towards a member included in Conversation API',
)

export type HrefMember = typeof HrefMemberSchema.infer

export const HrefRtcSchema = type('string.url').describe(
  'A link towards a rtc (leg) included in Conversation API',
)

export type HrefRtc = typeof HrefRtcSchema.infer

export const HrefUserSchema = type('string.url').describe(
  'A link towards a user included in Conversation API',
)

export type HrefUser = typeof HrefUserSchema.infer

export const ImageUrlSchema = type('string.url').describe(
  "A link to an image for conversations' and users' avatars",
)

export type ImageUrl = typeof ImageUrlSchema.infer

export const UserIdSchema = type('string').describe('User ID')

export type UserId = typeof UserIdSchema.infer

export const InitiatorSchema = type({
  'joined?': type({
    'isSystem?': type('boolean').describe(
      '`true` if the user was invited by an admin JWT. `user_id` and `member_id` will not exist if `true`',
    ),
    'member_id?': MemberIdSchema,
    'user_id?': UserIdSchema,
  }),
})

export type Initiator = typeof InitiatorSchema.infer

export const KnockerIdSchema = type('string').describe(
  'Knocker ID. A knocker is a pre-member of a conversation who does not exist yet',
)

export type KnockerId = typeof KnockerIdSchema.infer

export const LegStateSchema = type("'terminated'").describe('Leg Status')

export type LegState = typeof LegStateSchema.infer

export const MediaSchema = type({}).describe('Media Object')

export type Media = typeof MediaSchema.infer

export const MemberActionSchema = type("'invite' | 'join'").describe(
  'Invite or join a member to a conversation',
)

export type MemberAction = typeof MemberActionSchema.infer

export const MemberIdInvitingSchema = type('string').describe(
  'Member ID of the member that sends the invitation',
)

export type MemberIdInviting = typeof MemberIdInvitingSchema.infer

export const NameSchema = type('string').describe('Unique name')

export type Name = typeof NameSchema.infer

export const NameConversationSchema = type('string').describe('Unique name for a conversation')

export type NameConversation = typeof NameConversationSchema.infer

export const NameUserSchema = type('string').describe('Unique name for a user')

export type NameUser = typeof NameUserSchema.infer

export const PageSizeSchema = type('number >= 1 & number <= 100').describe(
  'The amount of records returned in this response',
)

export type PageSize = typeof PageSizeSchema.infer

export const RecordIndexSchema = type('number >= 0').describe(
  'Return `page_size` amount of conversations from this index in the response. That is, if your request returns 300 conversations, set `record_index` to 5 in order to return conversations 50 to 59. The default value is 0. That is, the first `page_size` calls.',
)

export type RecordIndex = typeof RecordIndexSchema.infer

export const SplitSchema = type('string').describe(
  'Record the sent and received audio in separate channels of a stereo recording',
)

export type Split = typeof SplitSchema.infer

export const TimestampSchema = type('string').describe('Timestamp')

export type Timestamp = typeof TimestampSchema.infer

export const TimestampDestroyedSchema = type('string').describe('Time of last update')

export type TimestampDestroyed = typeof TimestampDestroyedSchema.infer

export const TimestampLegEndTimeSchema = type('string').describe('Time of leg end')

export type TimestampLegEndTime = typeof TimestampLegEndTimeSchema.infer

export const TimestampLegStartTimeSchema = type('string').describe('Time of leg start')

export type TimestampLegStartTime = typeof TimestampLegStartTimeSchema.infer

export const TimestampObjLegSchema = type({
  'end?': TimestampSchema,
  'request?': TimestampSchema,
  'start?': TimestampCreatedSchema,
})

export type TimestampObjLeg = typeof TimestampObjLegSchema.infer

export const TimestampUpdatedSchema = type('string').describe('Time of last update')

export type TimestampUpdated = typeof TimestampUpdatedSchema.infer

export const TimestampResConversationSchema = type({
  'created?': TimestampCreatedSchema,
  'destroyed?': TimestampDestroyedSchema,
  'updated?': TimestampUpdatedSchema,
})

export type TimestampResConversation = typeof TimestampResConversationSchema.infer

export const TimestampResEventSchema = type('string').describe('Time of event creation')

export type TimestampResEvent = typeof TimestampResEventSchema.infer

export const TimestampResMemberSchema = type({
  'invited?': TimestampSchema,
  'joined?': TimestampSchema,
  'left?': TimestampSchema,
})

export type TimestampResMember = typeof TimestampResMemberSchema.infer

export const UserIdOrUserNameSchema = type('string').describe('user name or user id of the inviter')

export type UserIdOrUserName = typeof UserIdOrUserNameSchema.infer

export const ConversationIdParamsSchema = type('string')
export const DateEndParamsSchema = type('string')
export const DateStartParamsSchema = type('string')
export const EventIdParamsSchema = type('string')
export const LegIdParamsSchema = type('string')
export const MemberIdParamsSchema = type('string')
export const OrderParamsSchema = type("'asc' | 'desc' | 'ASC' | 'DESC'")
export const PageSizeParamsSchema = PageSizeSchema
export const RecordIndexParamsSchema = RecordIndexSchema
export const UserIdParamsSchema = type('string')

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const ConversationRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'display_name?': DisplayNameSchema,
        'image_url?': ImageUrlSchema,
        'name?': NameConversationSchema,
        'properties?': ConversationPropertiesSchema,
      }),
    },
  },
  description: 'Conversation Request Payload Object',
}
export const EmptyBodyRequestBody = {
  content: { 'application/json': { schema: type({}) } },
  description: 'Conversation Request Payload Object',
  required: true,
}
export const RecordConversationRequestBody = {
  content: {
    'application/json': {
      schema: type({
        action: ActionSchema,
        'event_method?': EventMethodSchema,
        'event_url?': EventUrlSchema,
        'format?': FormatSchema,
        'split?': SplitSchema,
      }),
    },
  },
  description: 'Record Conversation Request Payload Object',
}

export const ConversationLiteResponse = {
  content: {
    'application/json': {
      schema: type({ href: HrefConversationSchema, id: ConversationIdSchema }),
    },
  },
  description: 'Create / Update Conversation Response Payload Object',
}
export const SuccessEmptyJSONResponse = {
  content: { 'application/json': { schema: type({}).describe('Empty JSON payload') } },
  description: 'Success response with empty JSON',
}
