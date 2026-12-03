import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const searchHandler = new Hono()
  .get(
    '/search/:id_type/:id',
    sValidator('param', type({ id_type: "'trakt' | 'imdb' | 'tmdb' | 'tvdb'", id: 'string' })),
    sValidator('query', type({ 'type?': "'movie' | 'show' | 'episode' | 'person' | 'list'" })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:type',
    sValidator('param', type({ type: "'movie' | 'show' | 'episode' | 'person' | 'list'" })),
    sValidator('query', type({ query: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator(
      'json',
      type(
        "'title' | 'tagline' | 'overview' | 'people' | 'translations' | 'aliases' | 'name' | 'biography' | 'description'",
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
