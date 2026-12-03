import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ActionSchema,
  ChannelSchema,
  ConversationPropertiesSchema,
  DisplayNameSchema,
  EventBodySchema,
  EventMethodSchema,
  EventTypeSchema,
  EventUrlSchema,
  FormatSchema,
  ImageUrlSchema,
  KnockerIdSchema,
  MediaSchema,
  MemberActionSchema,
  MemberIdSchema,
  MemberIdInvitingSchema,
  NameConversationSchema,
  SplitSchema,
  UserIdSchema,
} from '../components'

export const conversationsHandler = new Hono()
  .get(
    '/conversations',
    sValidator(
      'query',
      type({
        'date_start?': 'string',
        'date_end?': 'string',
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 100')
          .describe('The amount of records returned in this response'),
        'record_index?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0')
          .describe(
            'Return `page_size` amount of conversations from this index in the response. That is, if your request returns 300 conversations, set `record_index` to 5 in order to return conversations 50 to 59. The default value is 0. That is, the first `page_size` calls.',
          ),
        'order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations',
    sValidator(
      'json',
      type({
        'display_name?': DisplayNameSchema,
        'image_url?': ImageUrlSchema,
        'name?': NameConversationSchema,
        'properties?': ConversationPropertiesSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id',
    sValidator('param', type({ conversation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id',
    sValidator('param', type({ conversation_id: 'string' })),
    sValidator(
      'json',
      type({
        'display_name?': DisplayNameSchema,
        'image_url?': ImageUrlSchema,
        'name?': NameConversationSchema,
        'properties?': ConversationPropertiesSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id',
    sValidator('param', type({ conversation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/events',
    sValidator('param', type({ conversation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:conversation_id/events',
    sValidator('param', type({ conversation_id: 'string' })),
    sValidator(
      'json',
      type({
        'body?': EventBodySchema,
        from: MemberIdSchema,
        'to?': MemberIdSchema,
        type: EventTypeSchema,
      }).describe('Create New Event Request Payload Object'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/events/:event_id',
    sValidator('param', type({ conversation_id: 'string', event_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id/events/:event_id',
    sValidator('param', type({ conversation_id: 'string', event_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/members',
    sValidator('param', type({ conversation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:conversation_id/members',
    sValidator('param', type({ conversation_id: 'string' })),
    sValidator(
      'json',
      type({
        'action?': MemberActionSchema,
        channel: ChannelSchema,
        'knocking_id?': KnockerIdSchema,
        'media?': MediaSchema,
        'member_id?': MemberIdSchema,
        'member_id_inviting?': MemberIdInvitingSchema,
        user_id: UserIdSchema,
      }).describe('Create a Member in invite state '),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/members/:member_id',
    sValidator('param', type({ conversation_id: 'string', member_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id/members/:member_id',
    sValidator('param', type({ conversation_id: 'string', member_id: 'string' })),
    sValidator('json', type({ 'action?': MemberActionSchema, 'channel?': ChannelSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id/members/:member_id',
    sValidator('param', type({ conversation_id: 'string', member_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id/record',
    sValidator('param', type({ conversation_id: 'string' })),
    sValidator(
      'json',
      type({
        action: ActionSchema,
        'event_method?': EventMethodSchema,
        'event_url?': EventUrlSchema,
        'format?': FormatSchema,
        'split?': SplitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
