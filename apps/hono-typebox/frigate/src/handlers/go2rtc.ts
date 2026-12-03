import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const go2rtcHandler = new Hono()
  .get('/go2rtc/streams', (c) => { throw new Error('Not implemented') })
  .get(
    '/go2rtc/streams/:stream_name',
    tbValidator('param', Type.Object({ stream_name: Type.Union([Type.String(), Type.Null()]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/go2rtc/streams/:stream_name',
    tbValidator('param', Type.Object({ stream_name: Type.String() })),
    tbValidator('query', Type.Object({ src: Type.Optional(Type.String({ default: '' })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/go2rtc/streams/:stream_name',
    tbValidator('param', Type.Object({ stream_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/go2rtc/streams/:stream_name/bitrate',
    tbValidator('param', Type.Object({ stream_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
