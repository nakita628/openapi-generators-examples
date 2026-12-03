import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const go2rtcHandler = new Hono()
  .get('/go2rtc/streams', (c) => { throw new Error('Not implemented') })
  .get(
    '/go2rtc/streams/:stream_name',
    sValidator(
      'param',
      z.object({
        stream_name: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/go2rtc/streams/:stream_name',
    sValidator('param', z.object({ stream_name: z.string() })),
    sValidator('query', z.object({ src: z.string().default('').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/go2rtc/streams/:stream_name',
    sValidator('param', z.object({ stream_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/go2rtc/streams/:stream_name/bitrate',
    sValidator('param', z.object({ stream_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
