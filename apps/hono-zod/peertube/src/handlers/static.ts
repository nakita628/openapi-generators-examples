import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const staticHandler = new Hono()
  .get(
    '/static/web-videos/:filename',
    sValidator('param', z.object({ filename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/static/web-videos/private/:filename',
    sValidator('param', z.object({ filename: z.string() })),
    sValidator('query', z.object({ videoFileToken: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/static/streaming-playlists/hls/:filename',
    sValidator('param', z.object({ filename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/static/streaming-playlists/hls/private/:filename',
    sValidator('param', z.object({ filename: z.string() })),
    sValidator(
      'query',
      z.object({
        videoFileToken: z.string().exactOptional(),
        reinjectVideoFileToken: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
