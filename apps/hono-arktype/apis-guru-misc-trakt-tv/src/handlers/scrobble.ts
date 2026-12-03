import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const scrobbleHandler = new Hono()
  .post(
    '/scrobble/pause',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator(
      'json',
      type({
        'app_date?': 'string',
        'app_version?': 'string',
        'movie?': type({
          'ids?': type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
          }),
          'title?': 'string',
          'year?': 'number',
        }),
        'progress?': 'number',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrobble/start',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator(
      'json',
      type({
        'app_date?': 'string',
        'app_version?': 'string',
        'movie?': type({
          'ids?': type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
          }),
          'title?': 'string',
          'year?': 'number',
        }),
        'progress?': 'number',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrobble/stop',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator(
      'json',
      type({
        'app_date?': 'string',
        'app_version?': 'string',
        'movie?': type({
          'ids?': type({
            'imdb?': 'string',
            'slug?': 'string',
            'tmdb?': 'number',
            'trakt?': 'number',
          }),
          'title?': 'string',
          'year?': 'number',
        }),
        'progress?': 'number',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
