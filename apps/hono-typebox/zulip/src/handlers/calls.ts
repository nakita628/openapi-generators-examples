import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const callsHandler = new Hono()
  .get(
    '/calls/bigbluebutton/create',
    tbValidator(
      'query',
      Type.Object({
        meeting_name: Type.String(),
        voice_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/nextcloud_talk/create',
    tbValidator(
      'form',
      Type.Object({
        room_name: Type.String({
          description: 'Room name for the Nextcloud Talk conversation.\n',
          examples: ['#Test > team check-in'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/calls/webex/create', (c) => { throw new Error('Not implemented') })
  .post('/calls/google_meet/create', (c) => { throw new Error('Not implemented') })
  .post('/calls/constructorgroups/create', (c) => { throw new Error('Not implemented') })
