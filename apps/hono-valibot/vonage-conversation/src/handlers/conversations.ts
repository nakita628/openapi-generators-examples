import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        date_start: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2018-01-01 10:00:00'] })),
        ),
        date_end: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2018-01-01 12:00:00'] }))),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.description('The amount of records returned in this response'),
          v.metadata({ examples: [50], default: 10 }),
        ),
        record_index: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
            ),
            '0',
          ),
          v.description(
            'Return `page_size` amount of conversations from this index in the response. That is, if your request returns 300 conversations, set `record_index` to 5 in order to return conversations 50 to 59. The default value is 0. That is, the first `page_size` calls.',
          ),
          v.metadata({ examples: [0], default: 0 }),
        ),
        order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC']), 'asc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations',
    sValidator(
      'json',
      v.partial(
        v.object({
          display_name: DisplayNameSchema,
          image_url: ImageUrlSchema,
          name: NameConversationSchema,
          properties: ConversationPropertiesSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id',
    sValidator('param', v.object({ conversation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id',
    sValidator('param', v.object({ conversation_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          display_name: DisplayNameSchema,
          image_url: ImageUrlSchema,
          name: NameConversationSchema,
          properties: ConversationPropertiesSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id',
    sValidator('param', v.object({ conversation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/events',
    sValidator('param', v.object({ conversation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:conversation_id/events',
    sValidator('param', v.object({ conversation_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          body: v.optional(EventBodySchema),
          from: MemberIdSchema,
          to: v.optional(MemberIdSchema),
          type: EventTypeSchema,
        }),
        v.description('Create New Event Request Payload Object'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/events/:event_id',
    sValidator('param', v.object({ conversation_id: v.string(), event_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id/events/:event_id',
    sValidator('param', v.object({ conversation_id: v.string(), event_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/members',
    sValidator('param', v.object({ conversation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:conversation_id/members',
    sValidator('param', v.object({ conversation_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          action: v.optional(MemberActionSchema),
          channel: ChannelSchema,
          knocking_id: v.optional(KnockerIdSchema),
          media: v.optional(MediaSchema),
          member_id: v.optional(MemberIdSchema),
          member_id_inviting: v.optional(MemberIdInvitingSchema),
          user_id: UserIdSchema,
        }),
        v.description('Create a Member in invite state '),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/members/:member_id',
    sValidator('param', v.object({ conversation_id: v.string(), member_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id/members/:member_id',
    sValidator('param', v.object({ conversation_id: v.string(), member_id: v.string() })),
    sValidator('json', v.partial(v.object({ action: MemberActionSchema, channel: ChannelSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id/members/:member_id',
    sValidator('param', v.object({ conversation_id: v.string(), member_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id/record',
    sValidator('param', v.object({ conversation_id: v.string() })),
    sValidator(
      'json',
      v.object({
        action: ActionSchema,
        event_method: v.optional(EventMethodSchema),
        event_url: v.optional(EventUrlSchema),
        format: v.optional(FormatSchema),
        split: v.optional(SplitSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
