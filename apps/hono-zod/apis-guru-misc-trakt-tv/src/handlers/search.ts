import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const searchHandler = new Hono()
  .get(
    '/search/:id_type/:id',
    sValidator(
      'param',
      z.object({ id_type: z.enum(['trakt', 'imdb', 'tmdb', 'tvdb']), id: z.string() }),
    ),
    sValidator(
      'query',
      z.object({ type: z.enum(['movie', 'show', 'episode', 'person', 'list']).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/:type',
    sValidator('param', z.object({ type: z.enum(['movie', 'show', 'episode', 'person', 'list']) })),
    sValidator('query', z.object({ query: z.string() })),
    sValidator(
      'header',
      z.object({
        'trakt-api-version': z.string().exactOptional(),
        'trakt-api-key': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.enum([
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
