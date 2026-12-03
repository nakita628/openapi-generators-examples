import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'after?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/chat/emotes', sValidator('query', type({ broadcaster_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/chat/emotes/global', (c) => { throw new Error('Not implemented') })
  .get(
    '/chat/emotes/set',
    sValidator(
      'query',
      type({
        emote_set_id: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/chat/badges', sValidator('query', type({ broadcaster_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/chat/badges/global', (c) => { throw new Error('Not implemented') })
  .get(
    '/chat/settings',
    sValidator('query', type({ broadcaster_id: 'string', 'moderator_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/chat/settings',
    sValidator('query', type({ broadcaster_id: 'string', moderator_id: 'string' })),
    sValidator('json', UpdateChatSettingsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/emotes/user',
    sValidator(
      'query',
      type({ user_id: 'string', 'after?': 'string', 'broadcaster_id?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/announcements',
    sValidator('query', type({ broadcaster_id: 'string', moderator_id: 'string' })),
    sValidator('json', SendChatAnnouncementBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/shoutouts',
    sValidator(
      'query',
      type({ from_broadcaster_id: 'string', to_broadcaster_id: 'string', moderator_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/chat/messages', sValidator('json', SendChatMessageBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/chat/pins',
    sValidator('query', type({ broadcaster_id: 'string', moderator_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/chat/pins',
    sValidator(
      'query',
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        message_id: 'string',
        'duration_seconds?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/pins',
    sValidator(
      'query',
      type({ broadcaster_id: 'string', moderator_id: 'string', message_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/chat/pins',
    sValidator(
      'query',
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        message_id: 'string',
        'duration_seconds?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/color',
    sValidator(
      'query',
      type({
        user_id: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/chat/color',
    sValidator(
      'query',
      type({
        user_id: 'string',
        color:
          "'blue' | 'blue_violet' | 'cadet_blue' | 'chocolate' | 'coral' | 'dodger_blue' | 'firebrick' | 'golden_rod' | 'green' | 'hot_pink' | 'orange_red' | 'red' | 'sea_green' | 'spring_green' | 'yellow_green'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
