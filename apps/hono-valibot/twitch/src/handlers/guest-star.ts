import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdateChannelGuestStarSettingsBodySchema } from '../components'

export const guestStarHandler = new Hono()
  .get(
    '/guest_star/channel_settings',
    sValidator('query', v.object({ broadcaster_id: v.string(), moderator_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/guest_star/channel_settings',
    sValidator('query', v.object({ broadcaster_id: v.string() })),
    sValidator('json', UpdateChannelGuestStarSettingsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/guest_star/session',
    sValidator('query', v.object({ broadcaster_id: v.string(), moderator_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/guest_star/session',
    sValidator('query', v.object({ broadcaster_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/guest_star/session',
    sValidator('query', v.object({ broadcaster_id: v.string(), session_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/guest_star/invites',
    sValidator(
      'query',
      v.object({ broadcaster_id: v.string(), moderator_id: v.string(), session_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/guest_star/invites',
    sValidator(
      'query',
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        session_id: v.string(),
        guest_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/guest_star/invites',
    sValidator(
      'query',
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        session_id: v.string(),
        guest_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/guest_star/slot',
    sValidator(
      'query',
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        session_id: v.string(),
        guest_id: v.string(),
        slot_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/guest_star/slot',
    sValidator(
      'query',
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        session_id: v.string(),
        guest_id: v.string(),
        slot_id: v.string(),
        should_reinvite_guest: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/guest_star/slot',
    sValidator(
      'query',
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        session_id: v.string(),
        source_slot_id: v.string(),
        destination_slot_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/guest_star/slot_settings',
    sValidator(
      'query',
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        session_id: v.string(),
        slot_id: v.string(),
        is_audio_enabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_video_enabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_live: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        volume: v.optional(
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
