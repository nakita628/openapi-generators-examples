import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations',
    sValidator(
      'json',
      z.object({
        display_name: DisplayNameSchema.exactOptional(),
        image_url: ImageUrlSchema.exactOptional(),
        name: NameConversationSchema.exactOptional(),
        properties: ConversationPropertiesSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id',
    sValidator('param', z.object({ conversation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id',
    sValidator('param', z.object({ conversation_id: z.string() })),
    sValidator(
      'json',
      z.object({
        display_name: DisplayNameSchema.exactOptional(),
        image_url: ImageUrlSchema.exactOptional(),
        name: NameConversationSchema.exactOptional(),
        properties: ConversationPropertiesSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id',
    sValidator('param', z.object({ conversation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/events',
    sValidator('param', z.object({ conversation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:conversation_id/events',
    sValidator('param', z.object({ conversation_id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          body: EventBodySchema.exactOptional(),
          from: MemberIdSchema,
          to: MemberIdSchema.exactOptional(),
          type: EventTypeSchema,
        })
        .meta({ description: 'Create New Event Request Payload Object' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/events/:event_id',
    sValidator('param', z.object({ conversation_id: z.string(), event_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id/events/:event_id',
    sValidator('param', z.object({ conversation_id: z.string(), event_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/members',
    sValidator('param', z.object({ conversation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:conversation_id/members',
    sValidator('param', z.object({ conversation_id: z.string() })),
    sValidator(
      'json',
      z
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/members/:member_id',
    sValidator('param', z.object({ conversation_id: z.string(), member_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id/members/:member_id',
    sValidator('param', z.object({ conversation_id: z.string(), member_id: z.string() })),
    sValidator(
      'json',
      z.object({
        action: MemberActionSchema.exactOptional(),
        channel: ChannelSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id/members/:member_id',
    sValidator('param', z.object({ conversation_id: z.string(), member_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id/record',
    sValidator('param', z.object({ conversation_id: z.string() })),
    sValidator(
      'json',
      z.object({
        action: ActionSchema,
        event_method: EventMethodSchema.exactOptional(),
        event_url: EventUrlSchema.exactOptional(),
        format: FormatSchema.exactOptional(),
        split: SplitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
