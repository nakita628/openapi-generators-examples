import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/chat/emotes', sValidator('query', v.object({ broadcaster_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/chat/emotes/global', (c) => { throw new Error('Not implemented') })
  .get(
    '/chat/emotes/set',
    sValidator(
      'query',
      v.object({
        emote_set_id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/chat/badges', sValidator('query', v.object({ broadcaster_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/chat/badges/global', (c) => { throw new Error('Not implemented') })
  .get(
    '/chat/settings',
    sValidator(
      'query',
      v.object({ broadcaster_id: v.string(), moderator_id: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/chat/settings',
    sValidator('query', v.object({ broadcaster_id: v.string(), moderator_id: v.string() })),
    sValidator('json', UpdateChatSettingsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/emotes/user',
    sValidator(
      'query',
      v.object({
        user_id: v.string(),
        after: v.optional(v.string()),
        broadcaster_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/announcements',
    sValidator('query', v.object({ broadcaster_id: v.string(), moderator_id: v.string() })),
    sValidator('json', SendChatAnnouncementBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/shoutouts',
    sValidator(
      'query',
      v.object({
        from_broadcaster_id: v.string(),
        to_broadcaster_id: v.string(),
        moderator_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/chat/messages', sValidator('json', SendChatMessageBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/chat/pins',
    sValidator('query', v.object({ broadcaster_id: v.string(), moderator_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/chat/pins',
    sValidator(
      'query',
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        message_id: v.string(),
        duration_seconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/pins',
    sValidator(
      'query',
      v.object({ broadcaster_id: v.string(), moderator_id: v.string(), message_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/chat/pins',
    sValidator(
      'query',
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        message_id: v.string(),
        duration_seconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/color',
    sValidator(
      'query',
      v.object({
        user_id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/chat/color',
    sValidator(
      'query',
      v.object({
        user_id: v.string(),
        color: v.picklist([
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
