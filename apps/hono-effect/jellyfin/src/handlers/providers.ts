import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const providersHandler = new Hono()
  .get(
    '/Providers/Lyrics/:lyricId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ lyricId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Providers/Subtitles/Subtitles/:subtitleId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ subtitleId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
