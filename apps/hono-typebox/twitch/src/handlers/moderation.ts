import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('query', Type.Object({ broadcaster_id: Type.String() })),
    tbValidator('json', CheckAutoModStatusBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/automod/message',
    tbValidator('json', ManageHeldAutoModMessagesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/automod/settings',
    tbValidator(
      'query',
      Type.Object({ broadcaster_id: Type.String(), moderator_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/moderation/automod/settings',
    tbValidator(
      'query',
      Type.Object({ broadcaster_id: Type.String(), moderator_id: Type.String() }),
    ),
    tbValidator('json', UpdateAutoModSettingsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/banned',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        user_id: Type.Optional(Type.Array(Type.String())),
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
        before: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/bans',
    tbValidator(
      'query',
      Type.Object({ broadcaster_id: Type.String(), moderator_id: Type.String() }),
    ),
    tbValidator('json', BanUserBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/bans',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        moderator_id: Type.String(),
        user_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/unban_requests',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        moderator_id: Type.String(),
        status: Type.String(),
        user_id: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/moderation/unban_requests',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        moderator_id: Type.String(),
        unban_request_id: Type.String(),
        status: Type.String(),
        resolution_text: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/blocked_terms',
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
  .post(
    '/moderation/blocked_terms',
    tbValidator(
      'query',
      Type.Object({ broadcaster_id: Type.String(), moderator_id: Type.String() }),
    ),
    tbValidator('json', AddBlockedTermBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/blocked_terms',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        moderator_id: Type.String(),
        id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/chat',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        moderator_id: Type.String(),
        message_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/channels',
    tbValidator(
      'query',
      Type.Object({
        user_id: Type.String(),
        after: Type.Optional(Type.String()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/moderators',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        user_id: Type.Optional(Type.Array(Type.String())),
        first: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/moderators',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String(), user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/moderators',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String(), user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/moderation/shield_mode',
    tbValidator(
      'query',
      Type.Object({ broadcaster_id: Type.String(), moderator_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/moderation/shield_mode',
    tbValidator(
      'query',
      Type.Object({ broadcaster_id: Type.String(), moderator_id: Type.String() }),
    ),
    tbValidator('json', UpdateShieldModeStatusBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/warnings',
    tbValidator(
      'query',
      Type.Object({ broadcaster_id: Type.String(), moderator_id: Type.String() }),
    ),
    tbValidator('json', WarnChatUserBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/moderation/suspicious_users',
    tbValidator(
      'query',
      Type.Object({ broadcaster_id: Type.String(), moderator_id: Type.String() }),
    ),
    tbValidator('json', AddSuspiciousStatusToChatUserBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/moderation/suspicious_users',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        moderator_id: Type.String(),
        user_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
