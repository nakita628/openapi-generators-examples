import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const checkinHandler = new Hono()
  .post(
    '/checkin',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator(
      'json',
      type({
        'app_date?': 'string',
        'app_version?': 'string',
        'message?': 'string',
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
        'sharing?': type({ 'tumblr?': 'boolean', 'twitter?': 'boolean' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checkin',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
