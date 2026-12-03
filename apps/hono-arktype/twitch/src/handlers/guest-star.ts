import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateChannelGuestStarSettingsBodySchema } from '../components'

export const guestStarHandler = new Hono()
  .get(
    '/guest_star/channel_settings',
    sValidator('query', type({ broadcaster_id: 'string', moderator_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/guest_star/channel_settings',
    sValidator('query', type({ broadcaster_id: 'string' })),
    sValidator('json', UpdateChannelGuestStarSettingsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/guest_star/session',
    sValidator('query', type({ broadcaster_id: 'string', moderator_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/guest_star/session', sValidator('query', type({ broadcaster_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/guest_star/session',
    sValidator('query', type({ broadcaster_id: 'string', session_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/guest_star/invites',
    sValidator(
      'query',
      type({ broadcaster_id: 'string', moderator_id: 'string', session_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/guest_star/invites',
    sValidator(
      'query',
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        session_id: 'string',
        guest_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/guest_star/invites',
    sValidator(
      'query',
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        session_id: 'string',
        guest_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/guest_star/slot',
    sValidator(
      'query',
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        session_id: 'string',
        guest_id: 'string',
        slot_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/guest_star/slot',
    sValidator(
      'query',
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        session_id: 'string',
        guest_id: 'string',
        slot_id: 'string',
        'should_reinvite_guest?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/guest_star/slot',
    sValidator(
      'query',
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        session_id: 'string',
        source_slot_id: 'string',
        'destination_slot_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/guest_star/slot_settings',
    sValidator(
      'query',
      type({
        broadcaster_id: 'string',
        moderator_id: 'string',
        session_id: 'string',
        slot_id: 'string',
        'is_audio_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_video_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_live?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'volume?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
