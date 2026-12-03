import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const providersHandler = new Hono()
  .get(
    '/Providers/Lyrics/:lyricId',
    sValidator('param', v.object({ lyricId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Providers/Subtitles/Subtitles/:subtitleId',
    sValidator('param', v.object({ subtitleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
