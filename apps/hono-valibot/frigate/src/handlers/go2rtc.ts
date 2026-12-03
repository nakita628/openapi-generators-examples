import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const go2rtcHandler = new Hono()
  .get('/go2rtc/streams', (c) => { throw new Error('Not implemented') })
  .get(
    '/go2rtc/streams/:stream_name',
    sValidator(
      'param',
      v.object({
        stream_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/go2rtc/streams/:stream_name',
    sValidator('param', v.object({ stream_name: v.string() })),
    sValidator('query', v.object({ src: v.optional(v.string(), '') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/go2rtc/streams/:stream_name',
    sValidator('param', v.object({ stream_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/go2rtc/streams/:stream_name/bitrate',
    sValidator('param', v.object({ stream_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
