import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdateChannelGuestStarSettingsBodySchema } from '../components'

export const guestStarHandler = new Hono()
  .get(
    '/guest_star/channel_settings',
    sValidator('query', z.object({ broadcaster_id: z.string(), moderator_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/guest_star/channel_settings',
    sValidator('query', z.object({ broadcaster_id: z.string() })),
    sValidator('json', UpdateChannelGuestStarSettingsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/guest_star/session',
    sValidator('query', z.object({ broadcaster_id: z.string(), moderator_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/guest_star/session',
    sValidator('query', z.object({ broadcaster_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/guest_star/session',
    sValidator('query', z.object({ broadcaster_id: z.string(), session_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/guest_star/invites',
    sValidator(
      'query',
      z.object({ broadcaster_id: z.string(), moderator_id: z.string(), session_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/guest_star/invites',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        session_id: z.string(),
        guest_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/guest_star/invites',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        session_id: z.string(),
        guest_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/guest_star/slot',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        session_id: z.string(),
        guest_id: z.string(),
        slot_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/guest_star/slot',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        session_id: z.string(),
        guest_id: z.string(),
        slot_id: z.string(),
        should_reinvite_guest: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/guest_star/slot',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        session_id: z.string(),
        source_slot_id: z.string(),
        destination_slot_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/guest_star/slot_settings',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string(),
        moderator_id: z.string(),
        session_id: z.string(),
        slot_id: z.string(),
        is_audio_enabled: z.stringbool().exactOptional(),
        is_video_enabled: z.stringbool().exactOptional(),
        is_live: z.stringbool().exactOptional(),
        volume: z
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
