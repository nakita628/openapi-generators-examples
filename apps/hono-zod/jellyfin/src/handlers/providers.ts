import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const providersHandler = new Hono()
  .get(
    '/Providers/Lyrics/:lyricId',
    sValidator('param', z.object({ lyricId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Providers/Subtitles/Subtitles/:subtitleId',
    sValidator('param', z.object({ subtitleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
