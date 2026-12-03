import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EventSchema = v.partial(
  v.object({
    _links: v.partial(
      v.object({
        self: v.partial(
          v.object({
            href: v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events/9',
                ],
              }),
            ),
          }),
        ),
      }),
    ),
    from: v.pipe(
      v.string(),
      v.description('The member ID of the sender'),
      v.metadata({ examples: ['MEM-afe887d8-d587-4280-9aae-dfa4c9227d5e'] }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the event'),
      v.metadata({ examples: [9] }),
    ),
    timestamp: v.pipe(
      v.string(),
      v.description('The time that the event happened'),
      v.metadata({ examples: ['2019-09-12T19:49:21.823Z'] }),
    ),
  }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const TextEventSchema = v.intersect([
  v.pipe(
    v.partial(
      v.object({
        body: v.pipe(
          v.partial(
            v.object({
              text: v.pipe(
                v.string(),
                v.description('The text sent in this event'),
                v.metadata({ examples: ['Hello World'] }),
              ),
            }),
          ),
          v.description('The body of the `text` event'),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.description('The ID of the Conversation that the member belongs to'),
          v.metadata({ examples: ['CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625'] }),
        ),
        type: v.pipe(
          v.string(),
          v.description('The event type (`text`)'),
          v.metadata({ examples: ['text'] }),
        ),
      }),
    ),
    v.description('Text'),
  ),
  EventSchema,
])

export type TextEvent = v.InferOutput<typeof TextEventSchema>

export const CustomEventSchema = v.intersect([
  v.pipe(
    v.partial(
      v.object({
        body: v.pipe(
          v.object({}),
          v.description('The body of your `custom` event'),
          v.metadata({ examples: [{ my: 'Custom Data' }] }),
        ),
        type: v.pipe(
          v.string(),
          v.description('The event type (`custom:<YOUR_IDENTIFIER>`)'),
          v.metadata({ examples: ['custom:my_event'] }),
        ),
      }),
    ),
    v.description('Custom'),
  ),
  EventSchema,
])

export type CustomEvent = v.InferOutput<typeof CustomEventSchema>

export const MemberListSchema = v.partial(
  v.object({
    _links: v.partial(
      v.object({
        self: v.partial(
          v.object({
            href: v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/members/MEM-e784d5d1-dff2-424a-9de7-bc34f1901177',
                ],
              }),
            ),
          }),
        ),
      }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('The display name of the User'),
      v.metadata({ examples: ['Ashley Arthur'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('Member ID'),
      v.metadata({ examples: ['MEM-afe887d8-d587-4280-9aae-dfa4c9227d5e'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the User'),
      v.metadata({ examples: ['ashley'] }),
    ),
    state: v.pipe(
      v.picklist(['INVITED', 'JOINED']),
      v.description('The state that the member is in for this conversation'),
      v.metadata({ examples: ['JOINED'] }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The ID of the User'),
      v.metadata({ examples: ['USR-2c52f0ec-7a48-4b52-9d47-df47482b2b7e'] }),
    ),
  }),
)

export type MemberList = v.InferOutput<typeof MemberListSchema>

export const MemberSchema = v.intersect([
  MemberListSchema,
  v.partial(
    v.object({
      channel: v.partial(
        v.object({
          type: v.pipe(
            v.literal('app'),
            v.description('The channel that the member joins with'),
            v.metadata({ examples: ['app'] }),
          ),
        }),
      ),
      initiator: v.partial(
        v.object({
          invited: v.partial(
            v.object({ is_system: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
          ),
          joined: v.partial(
            v.object({ is_system: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
          ),
        }),
      ),
      media: v.pipe(
        v.partial(
          v.object({
            audio_settings: v.pipe(
              v.partial(
                v.object({
                  earmuffed: v.pipe(
                    v.boolean(),
                    v.description('Can the member hear other participants?'),
                    v.metadata({ examples: [false] }),
                  ),
                  enabled: v.pipe(
                    v.boolean(),
                    v.description('Is audio enabled?'),
                    v.metadata({ examples: [false] }),
                  ),
                  muted: v.pipe(
                    v.boolean(),
                    v.description('Can the member speak to other participants?'),
                    v.metadata({ examples: [false] }),
                  ),
                }),
              ),
              v.description('The current audio state for the member'),
            ),
          }),
        ),
        v.description('The current media state for the member'),
      ),
      timestamp: v.partial(
        v.object({
          invited: v.pipe(
            v.string(),
            v.description('The time that an invitation was sent'),
            v.metadata({ examples: ['2019-09-03T18:40:24.324Z'] }),
          ),
          joined: v.pipe(
            v.string(),
            v.description('The time that the conversation was joined'),
            v.metadata({ examples: ['2019-09-12T16:27:07.450Z'] }),
          ),
          left: v.pipe(
            v.string(),
            v.description('The time that the member left the conversation'),
            v.metadata({ examples: ['2019-09-13T02:16:55.390Z'] }),
          ),
        }),
      ),
    }),
  ),
])

export type Member = v.InferOutput<typeof MemberSchema>

export const MemberInvitedEventSchema = v.intersect([
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.string(),
          v.description('The event type (`member:invited`)'),
          v.metadata({ examples: ['member:invited'] }),
        ),
      }),
    ),
    v.description('Member Invited'),
  ),
  EventSchema,
  v.partial(v.object({ body: MemberSchema })),
])

export type MemberInvitedEvent = v.InferOutput<typeof MemberInvitedEventSchema>

export const MemberLeftEventSchema = v.intersect([
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.string(),
          v.description('The event type (`member:left`)'),
          v.metadata({ examples: ['member:left'] }),
        ),
      }),
    ),
    v.description('Member Left'),
  ),
  EventSchema,
  v.partial(v.object({ body: MemberSchema })),
])

export type MemberLeftEvent = v.InferOutput<typeof MemberLeftEventSchema>

export const AllEventsSchema = v.union([
  TextEventSchema,
  CustomEventSchema,
  MemberInvitedEventSchema,
  MemberLeftEventSchema,
])

export type AllEvents = v.InferOutput<typeof AllEventsSchema>

export const ConversationDisplayNameSchema = v.pipe(
  v.string(),
  v.description('The public facing name of the conversation'),
  v.metadata({ examples: ['Conversation with Ashley'] }),
)

export type ConversationDisplayName = v.InferOutput<typeof ConversationDisplayNameSchema>

export const ConversationIdSchema = v.pipe(
  v.string(),
  v.description('Automatically generated conversation ID'),
  v.metadata({ examples: ['CON-c4724477-72ac-438e-9fc0-1d3e2ff8728c'] }),
)

export type ConversationId = v.InferOutput<typeof ConversationIdSchema>

export const ConversationImageUrlSchema = v.pipe(
  v.string(),
  v.description('An image URL that you associate with the conversation'),
  v.metadata({ examples: ['https://example.com/my-image.png'] }),
)

export type ConversationImageUrl = v.InferOutput<typeof ConversationImageUrlSchema>

export const ConversationNameSchema = v.pipe(
  v.string(),
  v.description('Your internal conversation name. Must be unique'),
  v.metadata({ examples: ['my-conversation'] }),
)

export type ConversationName = v.InferOutput<typeof ConversationNameSchema>

export const ConversationListSchema = v.partial(
  v.object({
    _links: v.partial(
      v.object({
        self: v.partial(
          v.object({
            href: v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  'https://api.nexmo.com/v0.2/conversations/CON-c4724477-72ac-438e-9fc0-1d3e2ff8728c',
                ],
              }),
            ),
          }),
        ),
      }),
    ),
    display_name: ConversationDisplayNameSchema,
    id: v.pipe(
      v.string(),
      v.description('The ID of the conversation'),
      v.metadata({ examples: ['CON-afe887d8-d587-4280-9aae-dfa4c9227d5e'] }),
    ),
    image_url: ConversationImageUrlSchema,
    name: ConversationNameSchema,
    timestamp: v.partial(
      v.object({
        created: v.pipe(
          v.string(),
          v.description('The time that the conversation was created'),
          v.metadata({ examples: ['2019-09-03T18:40:24.324Z'] }),
        ),
      }),
    ),
  }),
)

export type ConversationList = v.InferOutput<typeof ConversationListSchema>

export const UserIdSchema = v.pipe(
  v.string(),
  v.description('The ID of the user'),
  v.metadata({ examples: ['USR-e46d9542-752a-4786-8f12-25a2e623a793'] }),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const UserLinksSchema = v.partial(
  v.object({
    self: v.partial(
      v.object({
        href: v.pipe(
          v.string(),
          v.metadata({
            examples: ['https://api.nexmo.com/v0.2/users/USR-e46d9542-752a-4786-8f12-25a2e623a793'],
          }),
        ),
      }),
    ),
  }),
)

export type UserLinks = v.InferOutput<typeof UserLinksSchema>

export const UserNameSchema = v.pipe(
  v.string(),
  v.description('The name of the user'),
  v.metadata({ examples: ['ashley'] }),
)

export type UserName = v.InferOutput<typeof UserNameSchema>

export const UserListSchema = v.partial(
  v.object({ _links: UserLinksSchema, id: UserIdSchema, name: UserNameSchema }),
)

export type UserList = v.InferOutput<typeof UserListSchema>

export const ConversationIdParameterParamsSchema = v.string()
export const CursorParamsSchema = v.string()
export const DateEndParamsSchema = v.string()
export const DateStartParamsSchema = v.string()
export const EndIdParameterParamsSchema = v.string()
export const EventIdParameterParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const EventTypeParameterParamsSchema = v.string()
export const MemberIdParameterParamsSchema = v.string()
export const OrderParamsSchema = v.optional(v.picklist(['asc', 'desc']), 'asc')
export const PageSizeParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.maxValue(100),
    ),
    '10',
  ),
  v.metadata({ default: 10 }),
)
export const StartIdParameterParamsSchema = v.string()
export const UserIdParameterParamsSchema = v.string()

export const getConversationsHandler = defineHandler({
  query: v.object({
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
    cursor: v.optional(v.string()),
    date_start: v.optional(v.string()),
    date_end: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      _embedded: v.partial(
        v.object({
          data: v.partial(
            v.object({
              conversations: v.pipe(
                v.array(ConversationListSchema),
                v.description('List of conversations matching the provided filter'),
              ),
            }),
          ),
        }),
      ),
      _links: v.partial(
        v.object({
          first: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: ['https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10'],
                }),
              ),
            }),
          ),
          next: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
                  ],
                }),
              ),
            }),
          ),
          prev: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
                  ],
                }),
              ),
            }),
          ),
          self: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                  ],
                }),
              ),
            }),
          ),
        }),
      ),
      cursor: v.pipe(
        v.string(),
        v.description('Current cursor'),
        v.metadata({
          examples: [
            '88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
          ],
        }),
      ),
      page_size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of results returned on this page.'),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
})

export const getConversationsConversationIdEventsHandler = defineHandler({
  param: v.object({ conversation_id: v.string() }),
  query: v.object({
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
    cursor: v.optional(v.string()),
    start_id: v.optional(v.string()),
    end_id: v.optional(v.string()),
    event_type: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      _embedded: v.partial(
        v.object({
          data: v.partial(
            v.object({
              events: v.pipe(
                v.array(AllEventsSchema),
                v.description('List of events matching the provided filter'),
              ),
            }),
          ),
        }),
      ),
      _links: v.partial(
        v.object({
          first: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10',
                  ],
                }),
              ),
            }),
          ),
          next: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=4db03d9254d1cdaecc7b1fc15b6bf1a81f3d3151191d784f1327893f8dc96416',
                  ],
                }),
              ),
            }),
          ),
          prev: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=84963f79fd25785be9706bd38bfd30c264f71964fa4edc8d8b4dd5f30bbd9f7c',
                  ],
                }),
              ),
            }),
          ),
          self: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=a30e3b7a3dcda1434f64bbb1a5fa489b',
                  ],
                }),
              ),
            }),
          ),
        }),
      ),
      page_size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of results returned on this page.'),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
})

export const getConversationsConversationIdMembersHandler = defineHandler({
  param: v.object({ conversation_id: v.string() }),
  query: v.object({
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
    cursor: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      _embedded: v.partial(
        v.object({
          data: v.partial(
            v.object({
              members: v.pipe(
                v.array(MemberListSchema),
                v.description('List of members matching the provided filter'),
              ),
            }),
          ),
        }),
      ),
      _links: v.partial(
        v.object({
          first: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: ['https://api.nexmo.com/v0.2/members?order=desc&page_size=10'],
                }),
              ),
            }),
          ),
          next: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
                  ],
                }),
              ),
            }),
          ),
          prev: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
                  ],
                }),
              ),
            }),
          ),
          self: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                  ],
                }),
              ),
            }),
          ),
        }),
      ),
      page_size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of results returned on this page'),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
})

export const getUsersHandler = defineHandler({
  query: v.object({
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
    cursor: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      _embedded: v.partial(
        v.object({
          data: v.partial(
            v.object({
              users: v.pipe(
                v.array(UserListSchema),
                v.description('List of users matching the provided filter'),
              ),
            }),
          ),
        }),
      ),
      _links: v.partial(
        v.object({
          first: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: ['https://api.nexmo.com/v0.2/users?order=desc&page_size=10'],
                }),
              ),
            }),
          ),
          next: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
                  ],
                }),
              ),
            }),
          ),
          prev: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
                  ],
                }),
              ),
            }),
          ),
          self: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                  ],
                }),
              ),
            }),
          ),
        }),
      ),
      cursor: v.pipe(
        v.string(),
        v.description('Current cursor'),
        v.metadata({
          examples: [
            '88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
          ],
        }),
      ),
      page_size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of results returned on this page'),
        v.metadata({ examples: [10] }),
      ),
    }),
  ),
})
