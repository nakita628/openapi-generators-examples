import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  UpdateChatSettingsBodySchema,
  SendChatAnnouncementBodySchema,
  SendChatMessageBodySchema,
} from '../components'

export const chatHandler = new Hono()
  .get(
    '/chat/chatters',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/chat/emotes', sValidator('query', z.object({ broadcaster_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/chat/emotes/global', (c) => { throw new Error('Not implemented') })
  .get(
    '/chat/emotes/set',
    sValidator(
      'query',
      z.object({
        emote_set_id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/chat/badges', sValidator('query', z.object({ broadcaster_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/chat/badges/global', (c) => { throw new Error('Not implemented') })
  .get(
    '/chat/settings',
    sValidator(
      'query',
      z.object({ broadcaster_id: z.string(), moderator_id: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/chat/settings',
    sValidator('query', z.object({ broadcaster_id: z.string(), moderator_id: z.string() })),
    sValidator('json', UpdateChatSettingsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/emotes/user',
    sValidator(
      'query',
      z.object({
        user_id: z.string(),
        after: z.string().exactOptional(),
        broadcaster_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/announcements',
    sValidator('query', z.object({ broadcaster_id: z.string(), moderator_id: z.string() })),
    sValidator('json', SendChatAnnouncementBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/shoutouts',
    sValidator(
      'query',
      z.object({
        from_broadcaster_id: z.string(),
        to_broadcaster_id: z.string(),
        moderator_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/chat/messages', sValidator('json', SendChatMessageBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/chat/pins',
    sValidator('query', z.object({ broadcaster_id: z.string(), moderator_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/chat/pins',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        message_id: z.string(),
        duration_seconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/pins',
    sValidator(
      'query',
      z.object({ broadcaster_id: z.string(), moderator_id: z.string(), message_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/chat/pins',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        message_id: z.string(),
        duration_seconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/color',
    sValidator(
      'query',
      z.object({
        user_id: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/chat/color',
    sValidator(
      'query',
      z.object({
        user_id: z.string(),
        color: z.enum([
          'blue',
          'blue_violet',
          'cadet_blue',
          'chocolate',
          'coral',
          'dodger_blue',
          'firebrick',
          'golden_rod',
          'green',
          'hot_pink',
          'orange_red',
          'red',
          'sea_green',
          'spring_green',
          'yellow_green',
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
