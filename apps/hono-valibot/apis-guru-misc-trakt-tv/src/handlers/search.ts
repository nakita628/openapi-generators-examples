import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const searchHandler = new Hono()
  .get(
    '/search/:id_type/:id',
    sValidator(
      'param',
      v.object({ id_type: v.picklist(['trakt', 'imdb', 'tmdb', 'tvdb']), id: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ type: v.picklist(['movie', 'show', 'episode', 'person', 'list']) })),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:type',
    sValidator(
      'param',
      v.object({ type: v.picklist(['movie', 'show', 'episode', 'person', 'list']) }),
    ),
    sValidator('query', v.object({ query: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    sValidator(
      'json',
      v.picklist([
        'title',
        'tagline',
        'overview',
        'people',
        'translations',
        'aliases',
        'name',
        'biography',
        'description',
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
