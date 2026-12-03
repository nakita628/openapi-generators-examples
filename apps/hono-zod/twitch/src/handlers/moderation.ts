import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('query', z.object({ broadcaster_id: z.string() })),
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
    sValidator('query', z.object({ broadcaster_id: z.string(), moderator_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/moderation/automod/settings',
    sValidator('query', z.object({ broadcaster_id: z.string(), moderator_id: z.string() })),
    sValidator('json', UpdateAutoModSettingsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/banned',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string(),
        user_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/bans',
    sValidator('query', z.object({ broadcaster_id: z.string(), moderator_id: z.string() })),
    sValidator('json', BanUserBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/bans',
    sValidator(
      'query',
      z.object({ broadcaster_id: z.string(), moderator_id: z.string(), user_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/unban_requests',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        status: z.string(),
        user_id: z.string().exactOptional(),
        after: z.string().exactOptional(),
        first: z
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
  .patch(
    '/moderation/unban_requests',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        unban_request_id: z.string(),
        status: z.string(),
        resolution_text: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/blocked_terms',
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
  .post(
    '/moderation/blocked_terms',
    sValidator('query', z.object({ broadcaster_id: z.string(), moderator_id: z.string() })),
    sValidator('json', AddBlockedTermBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/blocked_terms',
    sValidator(
      'query',
      z.object({ broadcaster_id: z.string(), moderator_id: z.string(), id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/chat',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        message_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/channels',
    sValidator(
      'query',
      z.object({
        user_id: z.string(),
        after: z.string().exactOptional(),
        first: z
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
    '/moderation/moderators',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string(),
        user_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        first: z.string().exactOptional(),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/moderators',
    sValidator('query', z.object({ broadcaster_id: z.string(), user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/moderators',
    sValidator('query', z.object({ broadcaster_id: z.string(), user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/shield_mode',
    sValidator('query', z.object({ broadcaster_id: z.string(), moderator_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/moderation/shield_mode',
    sValidator('query', z.object({ broadcaster_id: z.string(), moderator_id: z.string() })),
    sValidator('json', UpdateShieldModeStatusBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/warnings',
    sValidator('query', z.object({ broadcaster_id: z.string(), moderator_id: z.string() })),
    sValidator('json', WarnChatUserBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/suspicious_users',
    sValidator('query', z.object({ broadcaster_id: z.string(), moderator_id: z.string() })),
    sValidator('json', AddSuspiciousStatusToChatUserBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/suspicious_users',
    sValidator(
      'query',
      z.object({ broadcaster_id: z.string(), moderator_id: z.string(), user_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
