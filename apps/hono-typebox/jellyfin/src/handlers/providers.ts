import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const providersHandler = new Hono()
  .get(
    '/Providers/Lyrics/:lyricId',
    tbValidator('param', Type.Object({ lyricId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Providers/Subtitles/Subtitles/:subtitleId',
    tbValidator('param', Type.Object({ subtitleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
