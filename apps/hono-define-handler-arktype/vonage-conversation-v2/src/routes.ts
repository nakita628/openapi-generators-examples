import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const EventSchema = type({
  '_links?': type({ 'self?': type({ 'href?': 'string' }) }),
  'from?': type('string').describe('The member ID of the sender'),
  'id?': type('number.integer').describe('The ID of the event'),
  'timestamp?': type('string').describe('The time that the event happened'),
})

export type Event = typeof EventSchema.infer

export const TextEventSchema = type(
  type({
    'body?': type({ 'text?': type('string').describe('The text sent in this event') }).describe(
      'The body of the `text` event',
    ),
    'conversation_id?': type('string').describe(
      'The ID of the Conversation that the member belongs to',
    ),
    'type?': type('string').describe('The event type (`text`)'),
  }).describe('Text'),
).and(EventSchema)

export type TextEvent = typeof TextEventSchema.infer

export const CustomEventSchema = type(
  type({
    'body?': type({}).describe('The body of your `custom` event'),
    'type?': type('string').describe('The event type (`custom:<YOUR_IDENTIFIER>`)'),
  }).describe('Custom'),
).and(EventSchema)

export type CustomEvent = typeof CustomEventSchema.infer

export const MemberListSchema = type({
  '_links?': type({ 'self?': type({ 'href?': 'string' }) }),
  'display_name?': type('string').describe('The display name of the User'),
  'id?': type('string').describe('Member ID'),
  'name?': type('string').describe('The name of the User'),
  'state?': type("'INVITED' | 'JOINED'").describe(
    'The state that the member is in for this conversation',
  ),
  'user_id?': type('string').describe('The ID of the User'),
})

export type MemberList = typeof MemberListSchema.infer

export const MemberSchema = type(MemberListSchema).and(
  type({
    'channel?': type({ 'type?': type("'app'").describe('The channel that the member joins with') }),
    'initiator?': type({
      'invited?': type({ 'is_system?': 'boolean' }),
      'joined?': type({ 'is_system?': 'boolean' }),
    }),
    'media?': type({
      'audio_settings?': type({
        'earmuffed?': type('boolean').describe('Can the member hear other participants?'),
        'enabled?': type('boolean').describe('Is audio enabled?'),
        'muted?': type('boolean').describe('Can the member speak to other participants?'),
      }).describe('The current audio state for the member'),
    }).describe('The current media state for the member'),
    'timestamp?': type({
      'invited?': type('string').describe('The time that an invitation was sent'),
      'joined?': type('string').describe('The time that the conversation was joined'),
      'left?': type('string').describe('The time that the member left the conversation'),
    }),
  }),
)

export type Member = typeof MemberSchema.infer

export const MemberInvitedEventSchema = type(
  type(
    type({ 'type?': type('string').describe('The event type (`member:invited`)') }).describe(
      'Member Invited',
    ),
  ).and(EventSchema),
).and(type({ 'body?': MemberSchema }))

export type MemberInvitedEvent = typeof MemberInvitedEventSchema.infer

export const MemberLeftEventSchema = type(
  type(
    type({ 'type?': type('string').describe('The event type (`member:left`)') }).describe(
      'Member Left',
    ),
  ).and(EventSchema),
).and(type({ 'body?': MemberSchema }))

export type MemberLeftEvent = typeof MemberLeftEventSchema.infer

export const AllEventsSchema = type(
  type(type(TextEventSchema).or(CustomEventSchema)).or(MemberInvitedEventSchema),
).or(MemberLeftEventSchema)

export type AllEvents = typeof AllEventsSchema.infer

export const ConversationDisplayNameSchema = type('string').describe(
  'The public facing name of the conversation',
)

export type ConversationDisplayName = typeof ConversationDisplayNameSchema.infer

export const ConversationIdSchema = type('string').describe(
  'Automatically generated conversation ID',
)

export type ConversationId = typeof ConversationIdSchema.infer

export const ConversationImageUrlSchema = type('string').describe(
  'An image URL that you associate with the conversation',
)

export type ConversationImageUrl = typeof ConversationImageUrlSchema.infer

export const ConversationNameSchema = type('string').describe(
  'Your internal conversation name. Must be unique',
)

export type ConversationName = typeof ConversationNameSchema.infer

export const ConversationListSchema = type({
  '_links?': type({ 'self?': type({ 'href?': 'string' }) }),
  'display_name?': ConversationDisplayNameSchema,
  'id?': type('string').describe('The ID of the conversation'),
  'image_url?': ConversationImageUrlSchema,
  'name?': ConversationNameSchema,
  'timestamp?': type({
    'created?': type('string').describe('The time that the conversation was created'),
  }),
})

export type ConversationList = typeof ConversationListSchema.infer

export const UserIdSchema = type('string').describe('The ID of the user')

export type UserId = typeof UserIdSchema.infer

export const UserLinksSchema = type({ 'self?': type({ 'href?': 'string' }) })

export type UserLinks = typeof UserLinksSchema.infer

export const UserNameSchema = type('string').describe('The name of the user')

export type UserName = typeof UserNameSchema.infer

export const UserListSchema = type({
  '_links?': UserLinksSchema,
  'id?': UserIdSchema,
  'name?': UserNameSchema,
})

export type UserList = typeof UserListSchema.infer

export const ConversationIdParameterParamsSchema = type('string')
export const CursorParamsSchema = type('string')
export const DateEndParamsSchema = type('string')
export const DateStartParamsSchema = type('string')
export const EndIdParameterParamsSchema = type('string')
export const EventIdParameterParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const EventTypeParameterParamsSchema = type('string')
export const MemberIdParameterParamsSchema = type('string')
export const OrderParamsSchema = type("'asc' | 'desc'")
export const PageSizeParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer <= 100')
export const StartIdParameterParamsSchema = type('string')
export const UserIdParameterParamsSchema = type('string')

export const getConversationsHandler = defineHandler({
  query: {
    '~standard': type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'order?': "'asc' | 'desc'",
      'cursor?': 'string',
      'date_start?': 'string',
      'date_end?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      '_embedded?': type({
        'data?': type({
          'conversations?': type(ConversationListSchema)
            .array()
            .describe('List of conversations matching the provided filter'),
        }),
      }),
      '_links?': type({
        'first?': type({ 'href?': 'string' }),
        'next?': type({ 'href?': 'string' }),
        'prev?': type({ 'href?': 'string' }),
        'self?': type({ 'href?': 'string' }),
      }),
      'cursor?': type('string').describe('Current cursor'),
      'page_size?': type('number.integer').describe('The number of results returned on this page.'),
    })['~standard'],
  },
})

export const getConversationsConversationIdEventsHandler = defineHandler({
  param: { '~standard': type({ conversation_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'order?': "'asc' | 'desc'",
      'cursor?': 'string',
      'start_id?': 'string',
      'end_id?': 'string',
      'event_type?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      '_embedded?': type({
        'data?': type({
          'events?': type(AllEventsSchema)
            .array()
            .describe('List of events matching the provided filter'),
        }),
      }),
      '_links?': type({
        'first?': type({ 'href?': 'string' }),
        'next?': type({ 'href?': 'string' }),
        'prev?': type({ 'href?': 'string' }),
        'self?': type({ 'href?': 'string' }),
      }),
      'page_size?': type('number.integer').describe('The number of results returned on this page.'),
    })['~standard'],
  },
})

export const getConversationsConversationIdMembersHandler = defineHandler({
  param: { '~standard': type({ conversation_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'order?': "'asc' | 'desc'",
      'cursor?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      '_embedded?': type({
        'data?': type({
          'members?': type(MemberListSchema)
            .array()
            .describe('List of members matching the provided filter'),
        }),
      }),
      '_links?': type({
        'first?': type({ 'href?': 'string' }),
        'next?': type({ 'href?': 'string' }),
        'prev?': type({ 'href?': 'string' }),
        'self?': type({ 'href?': 'string' }),
      }),
      'page_size?': type('number.integer').describe('The number of results returned on this page'),
    })['~standard'],
  },
})

export const getUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'order?': "'asc' | 'desc'",
      'cursor?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      '_embedded?': type({
        'data?': type({
          'users?': type(UserListSchema)
            .array()
            .describe('List of users matching the provided filter'),
        }),
      }),
      '_links?': type({
        'first?': type({ 'href?': 'string' }),
        'next?': type({ 'href?': 'string' }),
        'prev?': type({ 'href?': 'string' }),
        'self?': type({ 'href?': 'string' }),
      }),
      'cursor?': type('string').describe('Current cursor'),
      'page_size?': type('number.integer').describe('The number of results returned on this page'),
    })['~standard'],
  },
})
