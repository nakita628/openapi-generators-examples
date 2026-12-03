import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        date_start: Type.Optional(Type.String({ examples: ['2018-01-01 10:00:00'] })),
        date_end: Type.Optional(Type.String({ examples: ['2018-01-01 12:00:00'] })),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '10',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        record_index: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Union(
            [Type.Literal('asc'), Type.Literal('desc'), Type.Literal('ASC'), Type.Literal('DESC')],
            { default: 'asc' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations',
    tbValidator(
      'json',
      Type.Object({
        display_name: Type.Optional(DisplayNameSchema),
        image_url: Type.Optional(ImageUrlSchema),
        name: Type.Optional(NameConversationSchema),
        properties: Type.Optional(ConversationPropertiesSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id',
    tbValidator('param', Type.Object({ conversation_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id',
    tbValidator('param', Type.Object({ conversation_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        display_name: Type.Optional(DisplayNameSchema),
        image_url: Type.Optional(ImageUrlSchema),
        name: Type.Optional(NameConversationSchema),
        properties: Type.Optional(ConversationPropertiesSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id',
    tbValidator('param', Type.Object({ conversation_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/events',
    tbValidator('param', Type.Object({ conversation_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:conversation_id/events',
    tbValidator('param', Type.Object({ conversation_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          body: Type.Optional(EventBodySchema),
          from: MemberIdSchema,
          to: Type.Optional(MemberIdSchema),
          type: EventTypeSchema,
        },
        { description: 'Create New Event Request Payload Object' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/events/:event_id',
    tbValidator('param', Type.Object({ conversation_id: Type.String(), event_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id/events/:event_id',
    tbValidator('param', Type.Object({ conversation_id: Type.String(), event_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/members',
    tbValidator('param', Type.Object({ conversation_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:conversation_id/members',
    tbValidator('param', Type.Object({ conversation_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          action: Type.Optional(MemberActionSchema),
          channel: ChannelSchema,
          knocking_id: Type.Optional(KnockerIdSchema),
          media: Type.Optional(MediaSchema),
          member_id: Type.Optional(MemberIdSchema),
          member_id_inviting: Type.Optional(MemberIdInvitingSchema),
          user_id: UserIdSchema,
        },
        { description: 'Create a Member in invite state ' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/members/:member_id',
    tbValidator('param', Type.Object({ conversation_id: Type.String(), member_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id/members/:member_id',
    tbValidator('param', Type.Object({ conversation_id: Type.String(), member_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        action: Type.Optional(MemberActionSchema),
        channel: Type.Optional(ChannelSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id/members/:member_id',
    tbValidator('param', Type.Object({ conversation_id: Type.String(), member_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id/record',
    tbValidator('param', Type.Object({ conversation_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        action: ActionSchema,
        event_method: Type.Optional(EventMethodSchema),
        event_url: Type.Optional(EventUrlSchema),
        format: Type.Optional(FormatSchema),
        split: Type.Optional(SplitSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
