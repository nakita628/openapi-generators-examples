import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const HrefConversationSchema = z
  .url()
  .meta({
    description: 'A link towards a conversation included in Conversation API',
    examples: ['https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391'],
  })

export type HrefConversation = z.infer<typeof HrefConversationSchema>

export const LinksConversationSchema = z.object({
  self: z.object({ href: HrefConversationSchema.exactOptional() }).exactOptional(),
})

export type LinksConversation = z.infer<typeof LinksConversationSchema>

export const HrefConversationsListSchema = z
  .url()
  .meta({
    description: 'A link towards a conversations list included in Conversation API',
    examples: ['https://api.nexmo.com/v0.1/conversations?page_size=2&record_index=10&'],
  })

export type HrefConversationsList = z.infer<typeof HrefConversationsListSchema>

export const LinksConversationsListSchema = z
  .object({ self: z.object({ href: HrefConversationsListSchema }) })
  .meta({
    description:
      'A series of links between resources in this API in the http://stateless.co/hal_specification.html.',
  })

export type LinksConversationsList = z.infer<typeof LinksConversationsListSchema>

export const ActionSchema = z
  .enum(['start', 'stop'])
  .meta({ description: 'Recording Action', examples: ['start'] })

export type Action = z.infer<typeof ActionSchema>

export const LegIdSchema = z
  .string()
  .meta({
    description: 'The id of the leg. rtc_id and call_id are leg id',
    examples: ['a595959595959595995'],
  })

export type LegId = z.infer<typeof LegIdSchema>

export const ChannelTypeSchema = z
  .enum(['app', 'phone', 'sip', 'websocket', 'vbc'])
  .meta({ description: 'Channel type', examples: ['phone'] })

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

export type Channel = z.infer<typeof ChannelSchema>

export const ChannelNumberSchema = z
  .string()
  .meta({
    description: 'this can be a phone number or a random string',
    examples: ['a447700900585'],
  })

export type ChannelNumber = z.infer<typeof ChannelNumberSchema>

export const ConversationIdSchema = z
  .string()
  .meta({
    description: 'The unique identifier for this conversation',
    examples: ['CON-63f61863-4a51-4f6b-86e1-46edebio0391'],
  })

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

export type ConversationProperties = z.infer<typeof ConversationPropertiesSchema>

export const DisplayNameSchema = z
  .string()
  .meta({
    description: 'The display name for the conversation. It does not have to be unique',
    examples: ['Customer Chat'],
  })

export type DisplayName = z.infer<typeof DisplayNameSchema>

export const DisplayNameUserSchema = z
  .string()
  .meta({
    description: 'A string to be displayed as user name. It does not need to be unique',
    examples: ['My User Name'],
  })

export type DisplayNameUser = z.infer<typeof DisplayNameUserSchema>

export const EventBodySchema = z
  .object({})
  .meta({ description: 'Event Body', examples: [{ text: 'My Text' }] })

export type EventBody = z.infer<typeof EventBodySchema>

export const EventIdSchema = z
  .string()
  .meta({ description: 'Event id. This is a progressive integer', examples: ['5'] })

export type EventId = z.infer<typeof EventIdSchema>

export const EventMethodSchema = z
  .string()
  .default('POST')
  .meta({
    description: 'The HTTP method used to send event information to event_url.',
    examples: ['POST'],
  })

export type EventMethod = z.infer<typeof EventMethodSchema>

export const MemberIdSchema = z
  .string()
  .meta({ description: 'Member ID', examples: ['MEM-63f61863-4a51-4f6b-86e1-46edebio0391'] })

export type MemberId = z.infer<typeof MemberIdSchema>

export const HrefEventSchema = z
  .url()
  .meta({
    description: 'A link towards a conversation event included in Conversation API',
    examples: [
      'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391/events/1',
    ],
  })

export type HrefEvent = z.infer<typeof HrefEventSchema>

export const MemberStateSchema = z
  .enum(['invited', 'joined', 'left', 'unknown'])
  .meta({
    description:
      'The state that the member is in. Possible values are `invited`, `joined`, `left`, or `unknown`',
    examples: ['invited'],
  })

export type MemberState = z.infer<typeof MemberStateSchema>

export const TimestampCreatedSchema = z
  .string()
  .meta({ description: 'Time of creation', examples: ['2020-01-01T14:00:00.00Z'] })

export type TimestampCreated = z.infer<typeof TimestampCreatedSchema>

export const EventTypeSchema = z.string().meta({ description: 'Event type', examples: ['text'] })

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

export type EventRetrieved = z.infer<typeof EventRetrievedSchema>

export const EventUrlSchema = z
  .array(z.url())
  .meta({
    description: 'The webhook endpoint where recording progress events are sent to.',
    examples: [['https://example.com/event']],
  })

export type EventUrl = z.infer<typeof EventUrlSchema>

export const FormatSchema = z
  .enum(['mp3', 'wav'])
  .default('mp3')
  .meta({ description: 'Record the Conversation in a specific format.', examples: ['mp3'] })

export type Format = z.infer<typeof FormatSchema>

export const HrefSchema = z
  .url()
  .meta({
    description: 'A link towards a resources included in Conversation API',
    examples: ['https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391'],
  })

export type Href = z.infer<typeof HrefSchema>

export const HrefMemberSchema = z
  .url()
  .meta({
    description: 'A link towards a member included in Conversation API',
    examples: [
      'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391/members/MEM-63f61863-4a51-4f6b-86e1-46edebio0391',
    ],
  })

export type HrefMember = z.infer<typeof HrefMemberSchema>

export const HrefRtcSchema = z
  .url()
  .meta({
    description: 'A link towards a rtc (leg) included in Conversation API',
    examples: [
      'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391/rtc/7777777777777',
    ],
  })

export type HrefRtc = z.infer<typeof HrefRtcSchema>

export const HrefUserSchema = z
  .url()
  .meta({
    description: 'A link towards a user included in Conversation API',
    examples: ['https://api.nexmo.com/v0.1/users/USR-63f61863-4a51-4f6b-86e1-46edebio0391'],
  })

export type HrefUser = z.infer<typeof HrefUserSchema>

export const ImageUrlSchema = z
  .url()
  .meta({
    description: "A link to an image for conversations' and users' avatars",
    examples: ['https://example.com/image.png'],
  })

export type ImageUrl = z.infer<typeof ImageUrlSchema>

export const UserIdSchema = z
  .string()
  .meta({ description: 'User ID', examples: ['USR-63f61863-4a51-4f6b-86e1-46edebio0391'] })

export type UserId = z.infer<typeof UserIdSchema>

export const InitiatorSchema = z.object({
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

export type Initiator = z.infer<typeof InitiatorSchema>

export const KnockerIdSchema = z
  .string()
  .meta({
    description: 'Knocker ID. A knocker is a pre-member of a conversation who does not exist yet',
    examples: ['a972836a-450f-35fa-156c-52a2ab5b7d25'],
  })

export type KnockerId = z.infer<typeof KnockerIdSchema>

export const LegStateSchema = z
  .literal('terminated')
  .meta({ description: 'Leg Status', examples: ['terminated'] })

export type LegState = z.infer<typeof LegStateSchema>

export const MediaSchema = z
  .object({})
  .meta({
    description: 'Media Object',
    examples: [{ audio_settings: { earmuffed: false, enabled: false, muted: false } }],
  })

export type Media = z.infer<typeof MediaSchema>

export const MemberActionSchema = z
  .enum(['invite', 'join'])
  .meta({ description: 'Invite or join a member to a conversation', examples: ['join'] })

export type MemberAction = z.infer<typeof MemberActionSchema>

export const MemberIdInvitingSchema = z
  .string()
  .meta({
    description: 'Member ID of the member that sends the invitation',
    examples: ['MEM-63f61863-4a51-4f6b-86e1-46edebio0391'],
  })

export type MemberIdInviting = z.infer<typeof MemberIdInvitingSchema>

export const NameSchema = z
  .string()
  .meta({ description: 'Unique name', examples: ['my_unique_name'] })

export type Name = z.infer<typeof NameSchema>

export const NameConversationSchema = z
  .string()
  .meta({ description: 'Unique name for a conversation', examples: ['customer_chat'] })

export type NameConversation = z.infer<typeof NameConversationSchema>

export const NameUserSchema = z
  .string()
  .meta({ description: 'Unique name for a user', examples: ['my_user_name'] })

export type NameUser = z.infer<typeof NameUserSchema>

export const PageSizeSchema = z
  .number()
  .min(1)
  .max(100)
  .default(10)
  .meta({ description: 'The amount of records returned in this response', examples: [50] })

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

export type RecordIndex = z.infer<typeof RecordIndexSchema>

export const SplitSchema = z
  .string()
  .default('conversation')
  .meta({
    description: 'Record the sent and received audio in separate channels of a stereo recording',
    examples: ['conversation'],
  })

export type Split = z.infer<typeof SplitSchema>

export const TimestampSchema = z
  .string()
  .meta({ description: 'Timestamp', examples: ['2020-01-01T14:00:00.00Z'] })

export type Timestamp = z.infer<typeof TimestampSchema>

export const TimestampDestroyedSchema = z
  .string()
  .meta({ description: 'Time of last update', examples: ['2020-01-01T14:20:00.00Z'] })

export type TimestampDestroyed = z.infer<typeof TimestampDestroyedSchema>

export const TimestampLegEndTimeSchema = z
  .string()
  .meta({ description: 'Time of leg end', examples: ['2020-01-01T14:00:00.00Z'] })

export type TimestampLegEndTime = z.infer<typeof TimestampLegEndTimeSchema>

export const TimestampLegStartTimeSchema = z
  .string()
  .meta({ description: 'Time of leg start', examples: ['2020-01-01T14:00:00.00Z'] })

export type TimestampLegStartTime = z.infer<typeof TimestampLegStartTimeSchema>

export const TimestampObjLegSchema = z.object({
  end: TimestampSchema.exactOptional(),
  request: TimestampSchema.exactOptional(),
  start: TimestampCreatedSchema.exactOptional(),
})

export type TimestampObjLeg = z.infer<typeof TimestampObjLegSchema>

export const TimestampUpdatedSchema = z
  .string()
  .meta({ description: 'Time of last update', examples: ['2020-01-01T14:05:00.00Z'] })

export type TimestampUpdated = z.infer<typeof TimestampUpdatedSchema>

export const TimestampResConversationSchema = z.object({
  created: TimestampCreatedSchema.exactOptional(),
  destroyed: TimestampDestroyedSchema.exactOptional(),
  updated: TimestampUpdatedSchema.exactOptional(),
})

export type TimestampResConversation = z.infer<typeof TimestampResConversationSchema>

export const TimestampResEventSchema = z
  .string()
  .meta({ description: 'Time of event creation', examples: ['2020-01-01T14:00:00.00Z'] })

export type TimestampResEvent = z.infer<typeof TimestampResEventSchema>

export const TimestampResMemberSchema = z.object({
  invited: TimestampSchema.exactOptional(),
  joined: TimestampSchema.exactOptional(),
  left: TimestampSchema.exactOptional(),
})

export type TimestampResMember = z.infer<typeof TimestampResMemberSchema>

export const UserIdOrUserNameSchema = z
  .string()
  .meta({
    description: 'user name or user id of the inviter',
    examples: ['someone_else_user_name'],
  })

export type UserIdOrUserName = z.infer<typeof UserIdOrUserNameSchema>

export const ConversationIdParamsSchema = z.string()
export const DateEndParamsSchema = z.string().meta({ examples: ['2018-01-01 12:00:00'] })
export const DateStartParamsSchema = z.string().meta({ examples: ['2018-01-01 10:00:00'] })
export const EventIdParamsSchema = z.string()
export const LegIdParamsSchema = z.string()
export const MemberIdParamsSchema = z.string()
export const OrderParamsSchema = z.enum(['asc', 'desc', 'ASC', 'DESC']).default('asc')
export const PageSizeParamsSchema = PageSizeSchema
export const RecordIndexParamsSchema = RecordIndexSchema
export const UserIdParamsSchema = z.string()

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const ConversationRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        display_name: DisplayNameSchema.exactOptional(),
        image_url: ImageUrlSchema.exactOptional(),
        name: NameConversationSchema.exactOptional(),
        properties: ConversationPropertiesSchema.exactOptional(),
      }),
    },
  },
  description: 'Conversation Request Payload Object',
}
export const EmptyBodyRequestBody = {
  content: { 'application/json': { schema: z.object({}).meta({ examples: [{}] }) } },
  description: 'Conversation Request Payload Object',
  required: true,
}
export const RecordConversationRequestBody = {
  content: {
    'application/json': {
      schema: z.object({
        action: ActionSchema,
        event_method: EventMethodSchema.exactOptional(),
        event_url: EventUrlSchema.exactOptional(),
        format: FormatSchema.exactOptional(),
        split: SplitSchema.exactOptional(),
      }),
    },
  },
  description: 'Record Conversation Request Payload Object',
}

export const ConversationLiteResponse = {
  content: {
    'application/json': {
      schema: z.object({ href: HrefConversationSchema, id: ConversationIdSchema }),
    },
  },
  description: 'Create / Update Conversation Response Payload Object',
}
export const SuccessEmptyJSONResponse = {
  content: {
    'application/json': {
      schema: z.object({}).meta({ description: 'Empty JSON payload', examples: [{}] }),
    },
  },
  description: 'Success response with empty JSON',
}

export const getConversationsHandler = defineHandler({
  query: z.object({
    date_start: z
      .string()
      .meta({ examples: ['2018-01-01 10:00:00'] })
      .exactOptional(),
    date_end: z
      .string()
      .meta({ examples: ['2018-01-01 12:00:00'] })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1).max(100),
      )
      .default(10)
      .meta({ description: 'The amount of records returned in this response', examples: [50] })
      .exactOptional(),
    record_index: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0),
      )
      .default(0)
      .meta({
        description:
          'Return `page_size` amount of conversations from this index in the response. That is, if your request returns 300 conversations, set `record_index` to 5 in order to return conversations 50 to 59. The default value is 0. That is, the first `page_size` calls.',
        examples: [0],
      })
      .exactOptional(),
    order: z.enum(['asc', 'desc', 'ASC', 'DESC']).default('asc').exactOptional(),
  }),
  response: z.object({
    _embedded: z
      .object({
        conversations: z.array(
          z
            .looseObject({
              _links: z
                .object({
                  self: z.object({ href: HrefConversationSchema.exactOptional() }).exactOptional(),
                })
                .exactOptional(),
              name: NameConversationSchema,
              uuid: ConversationIdSchema,
            })
            .refine((val) => ['href'].every((key) => key in val)),
        ),
      })
      .meta({
        description:
          'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
      }),
    _links: LinksConversationsListSchema,
    count: z
      .number()
      .meta({
        description: 'The total number of records returned by your request.',
        examples: ['100'],
      }),
    page_size: PageSizeSchema,
    record_index: RecordIndexSchema,
  }),
})

export const postConversationsHandler = defineHandler({
  json: z.object({
    display_name: DisplayNameSchema.exactOptional(),
    image_url: ImageUrlSchema.exactOptional(),
    name: NameConversationSchema.exactOptional(),
    properties: ConversationPropertiesSchema.exactOptional(),
  }),
  response: z.object({ href: HrefConversationSchema, id: ConversationIdSchema }),
})

export const getConversationsConversationIdHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
  response: z
    .object({
      _links: LinksConversationSchema.exactOptional(),
      api_key: z.string().meta({ description: 'The API key for your account' }).exactOptional(),
      display_name: DisplayNameSchema.exactOptional(),
      members: z
        .array(
          z.object({
            channel: ChannelSchema.exactOptional(),
            initiator: InitiatorSchema.exactOptional(),
            member_id: MemberIdSchema.exactOptional(),
            name: NameUserSchema.exactOptional(),
            state: MemberStateSchema.exactOptional(),
            timestamp: TimestampResMemberSchema.exactOptional(),
            user_id: UserIdSchema.exactOptional(),
          }),
        )
        .meta({ description: 'Users associated to this conversation as members' })
        .exactOptional(),
      name: NameConversationSchema.exactOptional(),
      numbers: z.object({}).exactOptional(),
      properties: z
        .object({
          video: z
            .boolean()
            .meta({ examples: [false] })
            .exactOptional(),
        })
        .exactOptional(),
      sequence_number: z
        .string()
        .meta({
          description:
            'The last Event ID in this conversation. This ID can be used to [retrieve a specific event](#getEvent)',
          examples: ['1'],
        })
        .exactOptional(),
      timestamp: TimestampResConversationSchema.exactOptional(),
      uuid: ConversationIdSchema,
    })
    .meta({ description: 'Conversation Object' }),
})

export const putConversationsConversationIdHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
  json: z.object({
    display_name: DisplayNameSchema.exactOptional(),
    image_url: ImageUrlSchema.exactOptional(),
    name: NameConversationSchema.exactOptional(),
    properties: ConversationPropertiesSchema.exactOptional(),
  }),
  response: z.object({ href: HrefConversationSchema, id: ConversationIdSchema }),
})

export const deleteConversationsConversationIdHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
  response: z.object({}).meta({ description: 'Empty JSON payload', examples: [{}] }),
})

export const getConversationsConversationIdEventsHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
  response: z.array(EventRetrievedSchema),
})

export const postConversationsConversationIdEventsHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
  json: z
    .object({
      body: EventBodySchema.exactOptional(),
      from: MemberIdSchema,
      to: MemberIdSchema.exactOptional(),
      type: EventTypeSchema,
    })
    .meta({ description: 'Create New Event Request Payload Object' }),
  response: z
    .object({
      href: HrefEventSchema.exactOptional(),
      id: EventIdSchema.exactOptional(),
      timestamp: TimestampResEventSchema.exactOptional(),
    })
    .meta({ description: 'Create New Event Response Payload Object' }),
})

export const getConversationsConversationIdEventsEventIdHandler = defineHandler({
  param: z.object({ conversation_id: z.string(), event_id: z.string() }),
  response: EventRetrievedSchema,
})

export const deleteConversationsConversationIdEventsEventIdHandler = defineHandler({
  param: z.object({ conversation_id: z.string(), event_id: z.string() }),
  response: z.object({}).meta({ description: 'Empty JSON payload', examples: [{}] }),
})

export const getConversationsConversationIdMembersHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
  response: z.array(
    z.object({
      name: NameUserSchema,
      state: MemberStateSchema,
      user_id: UserIdSchema,
      user_name: NameUserSchema,
    }),
  ),
})

export const postConversationsConversationIdMembersHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
  json: z
    .object({
      action: MemberActionSchema.exactOptional(),
      channel: ChannelSchema,
      knocking_id: KnockerIdSchema.exactOptional(),
      media: MediaSchema.exactOptional(),
      member_id: MemberIdSchema.exactOptional(),
      member_id_inviting: MemberIdInvitingSchema.exactOptional(),
      user_id: UserIdSchema,
    })
    .meta({ description: 'Create a Member in invite state ' }),
  response: z.object({
    channel: ChannelSchema.exactOptional(),
    href: HrefMemberSchema.exactOptional(),
    id: MemberIdSchema.exactOptional(),
    initiator: InitiatorSchema.exactOptional(),
    state: MemberStateSchema.exactOptional(),
    timestamp: TimestampResMemberSchema.exactOptional(),
    user_id: UserIdSchema.exactOptional(),
  }),
})

export const getConversationsConversationIdMembersMemberIdHandler = defineHandler({
  param: z.object({ conversation_id: z.string(), member_id: z.string() }),
  response: z.object({
    href: HrefMemberSchema.exactOptional(),
    id: MemberIdSchema.exactOptional(),
  }),
})

export const putConversationsConversationIdMembersMemberIdHandler = defineHandler({
  param: z.object({ conversation_id: z.string(), member_id: z.string() }),
  json: z.object({
    action: MemberActionSchema.exactOptional(),
    channel: ChannelSchema.exactOptional(),
  }),
  response: z.object({
    href: HrefMemberSchema.exactOptional(),
    id: MemberIdSchema.exactOptional(),
  }),
})

export const deleteConversationsConversationIdMembersMemberIdHandler = defineHandler({
  param: z.object({ conversation_id: z.string(), member_id: z.string() }),
  response: z.object({}).meta({ description: 'Empty JSON payload', examples: [{}] }),
})

export const putConversationsConversationIdRecordHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
  json: z.object({
    action: ActionSchema,
    event_method: EventMethodSchema.exactOptional(),
    event_url: EventUrlSchema.exactOptional(),
    format: FormatSchema.exactOptional(),
    split: SplitSchema.exactOptional(),
  }),
})

export const getLegsHandler = defineHandler({
  response: z
    .object({
      _embedded: z
        .object({
          legs: z.array(
            z
              .looseObject({
                _embedded: z.object({}).exactOptional(),
                _links: z.object({}).exactOptional(),
                conversation_uuid: ConversationIdSchema.exactOptional(),
                from: z.object({}).exactOptional(),
                start_end: TimestampLegEndTimeSchema.exactOptional(),
                start_time: TimestampLegStartTimeSchema.exactOptional(),
                state: LegStateSchema.exactOptional(),
                to: z.object({}).exactOptional(),
                type: ChannelTypeSchema.exactOptional(),
                uuid: LegIdSchema,
              })
              .refine((val) => ['name', 'href'].every((key) => key in val)),
          ),
        })
        .meta({
          description:
            'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
        }),
      _links: z.object({ self: z.object({ href: z.string().exactOptional() }) }),
      count: z
        .number()
        .meta({
          description: 'The total number of records returned by your request.',
          examples: ['100'],
        }),
      page_size: PageSizeSchema,
      record_index: RecordIndexSchema,
    })
    .meta({
      description: 'List Legs Response Payload Object',
      examples: [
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
})

export const deleteLegsLegIdHandler = defineHandler({
  param: z.object({ leg_id: z.string() }),
  response: z.object({}).meta({ description: 'Empty JSON payload', examples: [{}] }),
})

export const getUsersHandler = defineHandler({
  response: z.array(
    z.object({
      href: HrefUserSchema.exactOptional(),
      id: UserIdSchema.exactOptional(),
      name: NameUserSchema.exactOptional(),
    }),
  ),
})

export const postUsersHandler = defineHandler({
  json: z
    .object({
      display_name: DisplayNameUserSchema.exactOptional(),
      image_url: ImageUrlSchema.exactOptional(),
      name: NameUserSchema.exactOptional(),
    })
    .meta({ description: 'Create a Member in invite state ' }),
  response: z.object({ href: HrefUserSchema.exactOptional(), id: UserIdSchema.exactOptional() }),
})

export const getUsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: z.object({
    href: z
      .string()
      .meta({
        examples: ['https://api.nexmo.com/v0.1/users/USR-63f61863-4a51-4f6b-86e1-46edebio0391'],
      })
      .exactOptional(),
    id: UserIdSchema.exactOptional(),
    name: NameUserSchema.exactOptional(),
  }),
})

export const putUsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  json: z.object({
    channels: ChannelSchema.exactOptional(),
    display_name: DisplayNameUserSchema.exactOptional(),
    image_url: ImageUrlSchema.exactOptional(),
    name: NameUserSchema.exactOptional(),
  }),
  response: z.object({ href: HrefUserSchema.exactOptional(), id: UserIdSchema.exactOptional() }),
})

export const deleteUsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: z.object({}).meta({ description: 'Empty JSON payload', examples: [{}] }),
})

export const getUsersUserIdConversationsHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: z.array(
    z.object({
      display_name: DisplayNameSchema.exactOptional(),
      href: HrefSchema.exactOptional(),
      id: ConversationIdSchema.exactOptional(),
      image_url: ImageUrlSchema.exactOptional(),
      member_id: MemberIdSchema.exactOptional(),
      name: NameConversationSchema.exactOptional(),
      sequence_number: z
        .int()
        .meta({
          description:
            "the id of the last event of the conversation (event's id is an incremental number",
          examples: ['123'],
        })
        .exactOptional(),
      state: MemberStateSchema.exactOptional(),
      timestamp: z.object({ created: TimestampSchema.exactOptional() }).exactOptional(),
    }),
  ),
})
