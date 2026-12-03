import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const callsHandler = new Hono()
  .get(
    '/calls/bigbluebutton/create',
    sValidator(
      'query',
      z.object({ meeting_name: z.string(), voice_only: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/nextcloud_talk/create',
    sValidator(
      'form',
      z.object({
        room_name: z
          .string()
          .meta({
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
