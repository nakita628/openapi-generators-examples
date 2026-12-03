import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GenreQueryFilterSchema } from '../components'

export const genresHandler = new Hono()
  .get(
    '/genres/anime',
    sValidator('query', v.partial(v.object({ filter: GenreQueryFilterSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genres/manga',
    sValidator('query', v.partial(v.object({ filter: GenreQueryFilterSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
