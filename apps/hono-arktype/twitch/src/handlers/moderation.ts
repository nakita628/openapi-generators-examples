import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CheckAutoModStatusBodySchema,
  ManageHeldAutoModMessagesBodySchema,
  UpdateAutoModSettingsBodySchema,
  BanUserBodySchema,
  AddBlockedTermBodySchema,
  UpdateShieldModeStatusBodySchema,
  WarnChatUserBodySchema,
  AddSuspiciousStatusToChatUserBodySchema,
} from '../components'

export const moderationHandler = new Hono()
  .post(
    '/moderation/enforcements/status',
    sValidator('query', type({ broadcaster_id: 'string' })),
    sValidator('json', CheckAutoModStatusBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/automod/message',
    sValidator('json', ManageHeldAutoModMessagesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/automod/settings',
    sValidator('query', type({ broadcaster_id: 'string', moderator_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/moderation/automod/settings',
    sValidator('query', type({ broadcaster_id: 'string', moderator_id: 'string' })),
    sValidator('json', UpdateAutoModSettingsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/banned',
    sValidator(
      'query',
      type({
        broadcaster_id: 'string',
        'user_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/bans',
    sValidator('query', type({ broadcaster_id: 'string', moderator_id: 'string' })),
    sValidator('json', BanUserBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/bans',
    sValidator(
      'query',
      type({ broadcaster_id: 'string', moderator_id: 'string', user_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/unban_requests',
    sValidator(
      'query',
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        status: 'string',
        'user_id?': 'string',
        'after?': 'string',
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/moderation/unban_requests',
    sValidator(
      'query',
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        unban_request_id: 'string',
        status: 'string',
        'resolution_text?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/blocked_terms',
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
  .post(
    '/moderation/blocked_terms',
    sValidator('query', type({ broadcaster_id: 'string', moderator_id: 'string' })),
    sValidator('json', AddBlockedTermBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/blocked_terms',
    sValidator('query', type({ broadcaster_id: 'string', moderator_id: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/chat',
    sValidator(
      'query',
      type({ broadcaster_id: 'string', moderator_id: 'string', 'message_id?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/channels',
    sValidator(
      'query',
      type({
        user_id: 'string',
        'after?': 'string',
        'first?': type('string')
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
    '/moderation/moderators',
    sValidator(
      'query',
      type({
        broadcaster_id: 'string',
        'user_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'first?': 'string',
        'after?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/moderators',
    sValidator('query', type({ broadcaster_id: 'string', user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/moderators',
    sValidator('query', type({ broadcaster_id: 'string', user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/shield_mode',
    sValidator('query', type({ broadcaster_id: 'string', moderator_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/moderation/shield_mode',
    sValidator('query', type({ broadcaster_id: 'string', moderator_id: 'string' })),
    sValidator('json', UpdateShieldModeStatusBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/warnings',
    sValidator('query', type({ broadcaster_id: 'string', moderator_id: 'string' })),
    sValidator('json', WarnChatUserBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/suspicious_users',
    sValidator('query', type({ broadcaster_id: 'string', moderator_id: 'string' })),
    sValidator('json', AddSuspiciousStatusToChatUserBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/suspicious_users',
    sValidator(
      'query',
      type({ broadcaster_id: 'string', moderator_id: 'string', user_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
