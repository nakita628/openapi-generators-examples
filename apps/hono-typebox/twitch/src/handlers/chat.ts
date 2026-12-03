import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  UpdateChatSettingsBodySchema,
  SendChatAnnouncementBodySchema,
  SendChatMessageBodySchema,
} from '../components'

export const chatHandler = new Hono()
  .get(
    '/chat/chatters',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        moderator_id: Type.String(),
        first: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/emotes',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/chat/emotes/global', (c) => { throw new Error('Not implemented') })
  .get(
    '/chat/emotes/set',
    tbValidator('query', Type.Object({ emote_set_id: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/badges',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/chat/badges/global', (c) => { throw new Error('Not implemented') })
  .get(
    '/chat/settings',
    tbValidator(
      'query',
      Type.Object({ broadcaster_id: Type.String(), moderator_id: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/chat/settings',
    tbValidator(
      'query',
      Type.Object({ broadcaster_id: Type.String(), moderator_id: Type.String() }),
    ),
    tbValidator('json', UpdateChatSettingsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/emotes/user',
    tbValidator(
      'query',
      Type.Object({
        user_id: Type.String(),
        after: Type.Optional(Type.String()),
        broadcaster_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/announcements',
    tbValidator(
      'query',
      Type.Object({ broadcaster_id: Type.String(), moderator_id: Type.String() }),
    ),
    tbValidator('json', SendChatAnnouncementBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/shoutouts',
    tbValidator(
      'query',
      Type.Object({
        from_broadcaster_id: Type.String(),
        to_broadcaster_id: Type.String(),
        moderator_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/chat/messages', tbValidator('json', SendChatMessageBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/chat/pins',
    tbValidator(
      'query',
      Type.Object({ broadcaster_id: Type.String(), moderator_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/chat/pins',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        moderator_id: Type.String(),
        message_id: Type.String(),
        duration_seconds: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/pins',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        moderator_id: Type.String(),
        message_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/chat/pins',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        moderator_id: Type.String(),
        message_id: Type.String(),
        duration_seconds: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/color',
    tbValidator('query', Type.Object({ user_id: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/chat/color',
    tbValidator(
      'query',
      Type.Object({
        user_id: Type.String(),
        color: Type.Union([
          Type.Literal('blue'),
          Type.Literal('blue_violet'),
          Type.Literal('cadet_blue'),
          Type.Literal('chocolate'),
          Type.Literal('coral'),
          Type.Literal('dodger_blue'),
          Type.Literal('firebrick'),
          Type.Literal('golden_rod'),
          Type.Literal('green'),
          Type.Literal('hot_pink'),
          Type.Literal('orange_red'),
          Type.Literal('red'),
          Type.Literal('sea_green'),
          Type.Literal('spring_green'),
          Type.Literal('yellow_green'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
