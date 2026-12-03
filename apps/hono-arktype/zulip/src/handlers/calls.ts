import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const callsHandler = new Hono()
  .get(
    '/calls/bigbluebutton/create',
    sValidator(
      'query',
      type({
        meeting_name: 'string',
        'voice_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/nextcloud_talk/create',
    sValidator(
      'form',
      type({
        room_name: type('string').describe('Room name for the Nextcloud Talk conversation.\n'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/calls/webex/create', (c) => { throw new Error('Not implemented') })
  .post('/calls/google_meet/create', (c) => { throw new Error('Not implemented') })
  .post('/calls/constructorgroups/create', (c) => { throw new Error('Not implemented') })
