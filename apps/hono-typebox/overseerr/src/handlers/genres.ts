import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const genresHandler = new Hono()
  .get(
    '/genres/movie',
    tbValidator(
      'query',
      Type.Object({ language: Type.Optional(Type.String({ examples: ['en'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genres/tv',
    tbValidator(
      'query',
      Type.Object({ language: Type.Optional(Type.String({ examples: ['en'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
