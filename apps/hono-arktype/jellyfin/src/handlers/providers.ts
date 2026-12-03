import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const providersHandler = new Hono()
  .get('/Providers/Lyrics/:lyricId', sValidator('param', type({ lyricId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/Providers/Subtitles/Subtitles/:subtitleId',
    sValidator('param', type({ subtitleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
