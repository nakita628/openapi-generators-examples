import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const callsHandler = new Hono()
  .get(
    '/calls/bigbluebutton/create',
    sValidator(
      'query',
      v.object({
        meeting_name: v.string(),
        voice_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/nextcloud_talk/create',
    sValidator(
      'form',
      v.object({
        room_name: v.pipe(
          v.string(),
          v.description('Room name for the Nextcloud Talk conversation.\n'),
          v.metadata({ examples: ['#Test > team check-in'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/calls/webex/create', (c) => { throw new Error('Not implemented') })
  .post('/calls/google_meet/create', (c) => { throw new Error('Not implemented') })
  .post('/calls/constructorgroups/create', (c) => { throw new Error('Not implemented') })
