import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { UpdateChannelGuestStarSettingsBodySchema } from '../components'

export const guestStarHandler = new Hono()
  .get(
    '/guest_star/channel_settings',
    tbValidator(
      'query',
      Type.Object({ broadcaster_id: Type.String(), moderator_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/guest_star/channel_settings',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String() })),
    tbValidator('json', UpdateChannelGuestStarSettingsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/guest_star/session',
    tbValidator(
      'query',
      Type.Object({ broadcaster_id: Type.String(), moderator_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/guest_star/session',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/guest_star/session',
    tbValidator('query', Type.Object({ broadcaster_id: Type.String(), session_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/guest_star/invites',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        moderator_id: Type.String(),
        session_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/guest_star/invites',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        moderator_id: Type.String(),
        session_id: Type.String(),
        guest_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/guest_star/invites',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        moderator_id: Type.String(),
        session_id: Type.String(),
        guest_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/guest_star/slot',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        moderator_id: Type.String(),
        session_id: Type.String(),
        guest_id: Type.String(),
        slot_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/guest_star/slot',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        moderator_id: Type.String(),
        session_id: Type.String(),
        guest_id: Type.String(),
        slot_id: Type.String(),
        should_reinvite_guest: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/guest_star/slot',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        moderator_id: Type.String(),
        session_id: Type.String(),
        source_slot_id: Type.String(),
        destination_slot_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/guest_star/slot_settings',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        moderator_id: Type.String(),
        session_id: Type.String(),
        slot_id: Type.String(),
        is_audio_enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        is_video_enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        is_live: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        volume: Type.Optional(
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
