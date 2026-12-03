import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const genresHandler = new Hono()
  .get('/genres/movie', sValidator('query', type({ 'language?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/genres/tv', sValidator('query', type({ 'language?': 'string' })), (c) => { throw new Error('Not implemented') })
