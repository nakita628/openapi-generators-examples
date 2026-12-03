import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GenreQueryFilterSchema } from '../components'

export const genresHandler = new Hono()
  .get(
    '/genres/anime',
    tbValidator('query', Type.Object({ filter: Type.Optional(GenreQueryFilterSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genres/manga',
    tbValidator('query', Type.Object({ filter: Type.Optional(GenreQueryFilterSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
