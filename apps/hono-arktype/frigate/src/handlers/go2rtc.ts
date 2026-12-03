import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const go2rtcHandler = new Hono()
  .get('/go2rtc/streams', (c) => { throw new Error('Not implemented') })
  .get(
    '/go2rtc/streams/:stream_name',
    sValidator(
      'param',
      type({
        stream_name: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/go2rtc/streams/:stream_name',
    sValidator('param', type({ stream_name: 'string' })),
    sValidator('query', type({ 'src?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/go2rtc/streams/:stream_name',
    sValidator('param', type({ stream_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/go2rtc/streams/:stream_name/bitrate',
    sValidator('param', type({ stream_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
