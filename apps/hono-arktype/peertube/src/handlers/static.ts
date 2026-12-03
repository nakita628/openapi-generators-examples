import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const staticHandler = new Hono()
  .get('/static/web-videos/:filename', sValidator('param', type({ filename: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/static/web-videos/private/:filename',
    sValidator('param', type({ filename: 'string' })),
    sValidator('query', type({ 'videoFileToken?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/static/streaming-playlists/hls/:filename',
    sValidator('param', type({ filename: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/static/streaming-playlists/hls/private/:filename',
    sValidator('param', type({ filename: 'string' })),
    sValidator(
      'query',
      type({
        'videoFileToken?': 'string',
        'reinjectVideoFileToken?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
