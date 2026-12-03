import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('query', v.object({ broadcaster_id: v.string() })),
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
    sValidator('query', v.object({ broadcaster_id: v.string(), moderator_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/moderation/automod/settings',
    sValidator('query', v.object({ broadcaster_id: v.string(), moderator_id: v.string() })),
    sValidator('json', UpdateAutoModSettingsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/banned',
    sValidator(
      'query',
      v.object({
        broadcaster_id: v.string(),
        user_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
        before: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/bans',
    sValidator('query', v.object({ broadcaster_id: v.string(), moderator_id: v.string() })),
    sValidator('json', BanUserBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/bans',
    sValidator(
      'query',
      v.object({ broadcaster_id: v.string(), moderator_id: v.string(), user_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/unban_requests',
    sValidator(
      'query',
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        status: v.string(),
        user_id: v.optional(v.string()),
        after: v.optional(v.string()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/moderation/unban_requests',
    sValidator(
      'query',
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        unban_request_id: v.string(),
        status: v.string(),
        resolution_text: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/blocked_terms',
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
  .post(
    '/moderation/blocked_terms',
    sValidator('query', v.object({ broadcaster_id: v.string(), moderator_id: v.string() })),
    sValidator('json', AddBlockedTermBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/blocked_terms',
    sValidator(
      'query',
      v.object({ broadcaster_id: v.string(), moderator_id: v.string(), id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/chat',
    sValidator(
      'query',
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        message_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/channels',
    sValidator(
      'query',
      v.object({
        user_id: v.string(),
        after: v.optional(v.string()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/moderators',
    sValidator(
      'query',
      v.object({
        broadcaster_id: v.string(),
        user_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        first: v.optional(v.string()),
        after: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/moderators',
    sValidator('query', v.object({ broadcaster_id: v.string(), user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/moderators',
    sValidator('query', v.object({ broadcaster_id: v.string(), user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/shield_mode',
    sValidator('query', v.object({ broadcaster_id: v.string(), moderator_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/moderation/shield_mode',
    sValidator('query', v.object({ broadcaster_id: v.string(), moderator_id: v.string() })),
    sValidator('json', UpdateShieldModeStatusBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/warnings',
    sValidator('query', v.object({ broadcaster_id: v.string(), moderator_id: v.string() })),
    sValidator('json', WarnChatUserBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/suspicious_users',
    sValidator('query', v.object({ broadcaster_id: v.string(), moderator_id: v.string() })),
    sValidator('json', AddSuspiciousStatusToChatUserBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/suspicious_users',
    sValidator(
      'query',
      v.object({ broadcaster_id: v.string(), moderator_id: v.string(), user_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
