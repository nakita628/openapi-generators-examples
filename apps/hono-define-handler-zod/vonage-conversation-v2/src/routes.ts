import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const EventSchema = z.object({
  _links: z
    .object({
      self: z
        .object({
          href: z
            .string()
            .meta({
              examples: [
                'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events/9',
              ],
            })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  from: z
    .string()
    .meta({
      description: 'The member ID of the sender',
      examples: ['MEM-afe887d8-d587-4280-9aae-dfa4c9227d5e'],
    })
    .exactOptional(),
  id: z
    .int()
    .meta({ description: 'The ID of the event', examples: [9] })
    .exactOptional(),
  timestamp: z
    .string()
    .meta({
      description: 'The time that the event happened',
      examples: ['2019-09-12T19:49:21.823Z'],
    })
    .exactOptional(),
})

export type Event = z.infer<typeof EventSchema>

export const TextEventSchema = z.intersection(
  z
    .object({
      body: z
        .object({
          text: z
            .string()
            .meta({ description: 'The text sent in this event', examples: ['Hello World'] })
            .exactOptional(),
        })
        .meta({ description: 'The body of the `text` event' })
        .exactOptional(),
      conversation_id: z
        .string()
        .meta({
          description: 'The ID of the Conversation that the member belongs to',
          examples: ['CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625'],
        })
        .exactOptional(),
      type: z
        .string()
        .meta({ description: 'The event type (`text`)', examples: ['text'] })
        .exactOptional(),
    })
    .meta({ description: 'Text' }),
  EventSchema,
)

export type TextEvent = z.infer<typeof TextEventSchema>

export const CustomEventSchema = z.intersection(
  z
    .object({
      body: z
        .object({})
        .meta({ description: 'The body of your `custom` event', examples: [{ my: 'Custom Data' }] })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description: 'The event type (`custom:<YOUR_IDENTIFIER>`)',
          examples: ['custom:my_event'],
        })
        .exactOptional(),
    })
    .meta({ description: 'Custom' }),
  EventSchema,
)

export type CustomEvent = z.infer<typeof CustomEventSchema>

export const MemberListSchema = z.object({
  _links: z
    .object({
      self: z
        .object({
          href: z
            .string()
            .meta({
              examples: [
                'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/members/MEM-e784d5d1-dff2-424a-9de7-bc34f1901177',
              ],
            })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  display_name: z
    .string()
    .meta({ description: 'The display name of the User', examples: ['Ashley Arthur'] })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'Member ID', examples: ['MEM-afe887d8-d587-4280-9aae-dfa4c9227d5e'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the User', examples: ['ashley'] })
    .exactOptional(),
  state: z
    .enum(['INVITED', 'JOINED'])
    .meta({
      description: 'The state that the member is in for this conversation',
      examples: ['JOINED'],
    })
    .exactOptional(),
  user_id: z
    .string()
    .meta({
      description: 'The ID of the User',
      examples: ['USR-2c52f0ec-7a48-4b52-9d47-df47482b2b7e'],
    })
    .exactOptional(),
})

export type MemberList = z.infer<typeof MemberListSchema>

export const MemberSchema = z.intersection(
  MemberListSchema,
  z.object({
    channel: z
      .object({
        type: z
          .literal('app')
          .meta({ description: 'The channel that the member joins with', examples: ['app'] })
          .exactOptional(),
      })
      .exactOptional(),
    initiator: z
      .object({
        invited: z
          .object({
            is_system: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
          })
          .exactOptional(),
        joined: z
          .object({
            is_system: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    media: z
      .object({
        audio_settings: z
          .object({
            earmuffed: z
              .boolean()
              .meta({ description: 'Can the member hear other participants?', examples: [false] })
              .exactOptional(),
            enabled: z
              .boolean()
              .meta({ description: 'Is audio enabled?', examples: [false] })
              .exactOptional(),
            muted: z
              .boolean()
              .meta({
                description: 'Can the member speak to other participants?',
                examples: [false],
              })
              .exactOptional(),
          })
          .meta({ description: 'The current audio state for the member' })
          .exactOptional(),
      })
      .meta({ description: 'The current media state for the member' })
      .exactOptional(),
    timestamp: z
      .object({
        invited: z
          .string()
          .meta({
            description: 'The time that an invitation was sent',
            examples: ['2019-09-03T18:40:24.324Z'],
          })
          .exactOptional(),
        joined: z
          .string()
          .meta({
            description: 'The time that the conversation was joined',
            examples: ['2019-09-12T16:27:07.450Z'],
          })
          .exactOptional(),
        left: z
          .string()
          .meta({
            description: 'The time that the member left the conversation',
            examples: ['2019-09-13T02:16:55.390Z'],
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
)

export type Member = z.infer<typeof MemberSchema>

export const MemberInvitedEventSchema = z.intersection(
  z.intersection(
    z
      .object({
        type: z
          .string()
          .meta({ description: 'The event type (`member:invited`)', examples: ['member:invited'] })
          .exactOptional(),
      })
      .meta({ description: 'Member Invited' }),
    EventSchema,
  ),
  z.object({ body: MemberSchema.exactOptional() }),
)

export type MemberInvitedEvent = z.infer<typeof MemberInvitedEventSchema>

export const MemberLeftEventSchema = z.intersection(
  z.intersection(
    z
      .object({
        type: z
          .string()
          .meta({ description: 'The event type (`member:left`)', examples: ['member:left'] })
          .exactOptional(),
      })
      .meta({ description: 'Member Left' }),
    EventSchema,
  ),
  z.object({ body: MemberSchema.exactOptional() }),
)

export type MemberLeftEvent = z.infer<typeof MemberLeftEventSchema>

export const AllEventsSchema = z.union([
  TextEventSchema,
  CustomEventSchema,
  MemberInvitedEventSchema,
  MemberLeftEventSchema,
])

export type AllEvents = z.infer<typeof AllEventsSchema>

export const ConversationDisplayNameSchema = z
  .string()
  .meta({
    description: 'The public facing name of the conversation',
    examples: ['Conversation with Ashley'],
  })

export type ConversationDisplayName = z.infer<typeof ConversationDisplayNameSchema>

export const ConversationIdSchema = z
  .string()
  .meta({
    description: 'Automatically generated conversation ID',
    examples: ['CON-c4724477-72ac-438e-9fc0-1d3e2ff8728c'],
  })

export type ConversationId = z.infer<typeof ConversationIdSchema>

export const ConversationImageUrlSchema = z
  .string()
  .meta({
    description: 'An image URL that you associate with the conversation',
    examples: ['https://example.com/my-image.png'],
  })

export type ConversationImageUrl = z.infer<typeof ConversationImageUrlSchema>

export const ConversationNameSchema = z
  .string()
  .meta({
    description: 'Your internal conversation name. Must be unique',
    examples: ['my-conversation'],
  })

export type ConversationName = z.infer<typeof ConversationNameSchema>

export const ConversationListSchema = z.object({
  _links: z
    .object({
      self: z
        .object({
          href: z
            .string()
            .meta({
              examples: [
                'https://api.nexmo.com/v0.2/conversations/CON-c4724477-72ac-438e-9fc0-1d3e2ff8728c',
              ],
            })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  display_name: ConversationDisplayNameSchema.exactOptional(),
  id: z
    .string()
    .meta({
      description: 'The ID of the conversation',
      examples: ['CON-afe887d8-d587-4280-9aae-dfa4c9227d5e'],
    })
    .exactOptional(),
  image_url: ConversationImageUrlSchema.exactOptional(),
  name: ConversationNameSchema.exactOptional(),
  timestamp: z
    .object({
      created: z
        .string()
        .meta({
          description: 'The time that the conversation was created',
          examples: ['2019-09-03T18:40:24.324Z'],
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ConversationList = z.infer<typeof ConversationListSchema>

export const UserIdSchema = z
  .string()
  .meta({
    description: 'The ID of the user',
    examples: ['USR-e46d9542-752a-4786-8f12-25a2e623a793'],
  })

export type UserId = z.infer<typeof UserIdSchema>

export const UserLinksSchema = z.object({
  self: z
    .object({
      href: z
        .string()
        .meta({
          examples: ['https://api.nexmo.com/v0.2/users/USR-e46d9542-752a-4786-8f12-25a2e623a793'],
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type UserLinks = z.infer<typeof UserLinksSchema>

export const UserNameSchema = z
  .string()
  .meta({ description: 'The name of the user', examples: ['ashley'] })

export type UserName = z.infer<typeof UserNameSchema>

export const UserListSchema = z.object({
  _links: UserLinksSchema.exactOptional(),
  id: UserIdSchema.exactOptional(),
  name: UserNameSchema.exactOptional(),
})

export type UserList = z.infer<typeof UserListSchema>

export const ConversationIdParameterParamsSchema = z.string()
export const CursorParamsSchema = z.string()
export const DateEndParamsSchema = z.string()
export const DateStartParamsSchema = z.string()
export const EndIdParameterParamsSchema = z.string()
export const EventIdParameterParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const EventTypeParameterParamsSchema = z.string()
export const MemberIdParameterParamsSchema = z.string()
export const OrderParamsSchema = z.enum(['asc', 'desc']).default('asc')
export const PageSizeParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().max(100),
  )
  .default(10)
export const StartIdParameterParamsSchema = z.string()
export const UserIdParameterParamsSchema = z.string()

export const getConversationsHandler = defineHandler({
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .default(10)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    cursor: z.string().exactOptional(),
    date_start: z.string().exactOptional(),
    date_end: z.string().exactOptional(),
  }),
  response: z.object({
    _embedded: z
      .object({
        data: z
          .object({
            conversations: z
              .array(ConversationListSchema)
              .meta({ description: 'List of conversations matching the provided filter' })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    _links: z
      .object({
        first: z
          .object({
            href: z
              .string()
              .meta({
                examples: ['https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        next: z
          .object({
            href: z
              .string()
              .meta({
                examples: [
                  'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
        prev: z
          .object({
            href: z
              .string()
              .meta({
                examples: [
                  'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
        self: z
          .object({
            href: z
              .string()
              .meta({
                examples: [
                  'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    cursor: z
      .string()
      .meta({
        description: 'Current cursor',
        examples: [
          '88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
        ],
      })
      .exactOptional(),
    page_size: z
      .int()
      .meta({ description: 'The number of results returned on this page.', examples: [10] })
      .exactOptional(),
  }),
})

export const getConversationsConversationIdEventsHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .default(10)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    cursor: z.string().exactOptional(),
    start_id: z.string().exactOptional(),
    end_id: z.string().exactOptional(),
    event_type: z.string().exactOptional(),
  }),
  response: z.object({
    _embedded: z
      .object({
        data: z
          .object({
            events: z
              .array(AllEventsSchema)
              .meta({ description: 'List of events matching the provided filter' })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    _links: z
      .object({
        first: z
          .object({
            href: z
              .string()
              .meta({
                examples: [
                  'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
        next: z
          .object({
            href: z
              .string()
              .meta({
                examples: [
                  'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=4db03d9254d1cdaecc7b1fc15b6bf1a81f3d3151191d784f1327893f8dc96416',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
        prev: z
          .object({
            href: z
              .string()
              .meta({
                examples: [
                  'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=84963f79fd25785be9706bd38bfd30c264f71964fa4edc8d8b4dd5f30bbd9f7c',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
        self: z
          .object({
            href: z
              .string()
              .meta({
                examples: [
                  'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=a30e3b7a3dcda1434f64bbb1a5fa489b',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    page_size: z
      .int()
      .meta({ description: 'The number of results returned on this page.', examples: [10] })
      .exactOptional(),
  }),
})

export const getConversationsConversationIdMembersHandler = defineHandler({
  param: z.object({ conversation_id: z.string() }),
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .default(10)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z.object({
    _embedded: z
      .object({
        data: z
          .object({
            members: z
              .array(MemberListSchema)
              .meta({ description: 'List of members matching the provided filter' })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    _links: z
      .object({
        first: z
          .object({
            href: z
              .string()
              .meta({ examples: ['https://api.nexmo.com/v0.2/members?order=desc&page_size=10'] })
              .exactOptional(),
          })
          .exactOptional(),
        next: z
          .object({
            href: z
              .string()
              .meta({
                examples: [
                  'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
        prev: z
          .object({
            href: z
              .string()
              .meta({
                examples: [
                  'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
        self: z
          .object({
            href: z
              .string()
              .meta({
                examples: [
                  'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    page_size: z
      .int()
      .meta({ description: 'The number of results returned on this page', examples: [10] })
      .exactOptional(),
  }),
})

export const getUsersHandler = defineHandler({
  query: z.object({
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .default(10)
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z.object({
    _embedded: z
      .object({
        data: z
          .object({
            users: z
              .array(UserListSchema)
              .meta({ description: 'List of users matching the provided filter' })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    _links: z
      .object({
        first: z
          .object({
            href: z
              .string()
              .meta({ examples: ['https://api.nexmo.com/v0.2/users?order=desc&page_size=10'] })
              .exactOptional(),
          })
          .exactOptional(),
        next: z
          .object({
            href: z
              .string()
              .meta({
                examples: [
                  'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
        prev: z
          .object({
            href: z
              .string()
              .meta({
                examples: [
                  'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
        self: z
          .object({
            href: z
              .string()
              .meta({
                examples: [
                  'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    cursor: z
      .string()
      .meta({
        description: 'Current cursor',
        examples: [
          '88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
        ],
      })
      .exactOptional(),
    page_size: z
      .int()
      .meta({ description: 'The number of results returned on this page', examples: [10] })
      .exactOptional(),
  }),
})
