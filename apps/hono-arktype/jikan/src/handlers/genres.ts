import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GenreQueryFilterSchema } from '../components'

export const genresHandler = new Hono()
  .get('/genres/anime', sValidator('query', type({ 'filter?': GenreQueryFilterSchema })), (c) => { throw new Error('Not implemented') })
  .get('/genres/manga', sValidator('query', type({ 'filter?': GenreQueryFilterSchema })), (c) => { throw new Error('Not implemented') })
