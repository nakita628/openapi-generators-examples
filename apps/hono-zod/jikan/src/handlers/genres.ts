import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GenreQueryFilterSchema } from '../components'

export const genresHandler = new Hono()
  .get(
    '/genres/anime',
    sValidator('query', z.object({ filter: GenreQueryFilterSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genres/manga',
    sValidator('query', z.object({ filter: GenreQueryFilterSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
