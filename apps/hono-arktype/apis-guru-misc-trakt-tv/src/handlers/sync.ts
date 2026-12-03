import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const syncHandler = new Hono()
  .post(
    '/sync/collection',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator(
      'json',
      type({
        'episodes?': type(
          type({
            'ids?': type({
              'imdb?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
          }),
        ).array(),
        'movies?': type(
          type({
            'audio?': 'string',
            'audio_channels?': 'string',
            'collected_at?': 'string',
            'hdr?': 'string',
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
            }),
            'media_type?': 'string',
            'resolution?': 'string',
            'title?': 'string',
            'year?': 'number',
          }),
        ).array(),
        'seasons?': type(
          type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
        ).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            seasons: type(
              type({
                'episodes?': type(
                  type({
                    'audio?': 'string',
                    'audio_channels?': 'string',
                    'media_type?': 'string',
                    number: 'number',
                    'resolution?': 'string',
                  }),
                ).array(),
                number: 'number',
              }),
            ).array(),
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/collection/remove',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator(
      'json',
      type({
        'episodes?': type(
          type({
            'ids?': type({
              'imdb?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
          }),
        ).array(),
        'movies?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
            }),
            'title?': 'string',
            'year?': 'number',
          }),
        ).array(),
        'seasons?': type(
          type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
        ).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            seasons: type(
              type({ 'episodes?': type(type({ number: 'number' })).array(), number: 'number' }),
            ).array(),
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sync/collection/:type',
    sValidator('param', type({ type: "'movies' | 'shows'" })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/history',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator(
      'json',
      type({
        'episodes?': type(
          type({
            'ids?': type({
              'imdb?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            'watched_at?': 'string',
          }),
        ).array(),
        'movies?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
            }),
            'title?': 'string',
            'watched_at?': 'string',
            'year?': 'number',
          }),
        ).array(),
        'seasons?': type(
          type({
            'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }),
            'watched_at?': 'string',
          }),
        ).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            seasons: type(
              type({
                'episodes?': type(type({ number: 'number', 'watched_at?': 'string' })).array(),
                number: 'number',
                'watched_at?': 'string',
              }),
            ).array(),
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/history/remove',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator(
      'json',
      type({
        'episodes?': type(
          type({
            'ids?': type({
              'imdb?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
          }),
        ).array(),
        'ids?': 'number[]',
        'movies?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
            }),
            'title?': 'string',
            'year?': 'number',
          }),
        ).array(),
        'seasons?': type(
          type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
        ).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            seasons: type(
              type({ 'episodes?': type(type({ number: 'number' })).array(), number: 'number' }),
            ).array(),
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sync/history/:type/:id',
    sValidator(
      'param',
      type({
        type: "'movies' | 'shows' | 'seasons' | 'episodes'",
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'start_at?': 'string', 'end_at?': 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sync/last_activities',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sync/playback/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sync/playback/:type',
    sValidator('param', type({ type: "'movies' | 'episodes'" })),
    sValidator('query', type({ 'start_at?': 'string', 'end_at?': 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/ratings',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator(
      'json',
      type({
        'episodes?': type(
          type({
            'ids?': type({
              'imdb?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            'rating?': 'number',
          }),
        ).array(),
        'movies?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
            }),
            'rated_at?': 'string',
            rating: 'number',
            'title?': 'string',
            'year?': 'number',
          }),
        ).array(),
        'seasons?': type(
          type({
            'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }),
            'rating?': 'number',
          }),
        ).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            'rating?': 'number',
            seasons: type(
              type({
                'episodes?': type(type({ number: 'number', rating: 'number' })).array(),
                number: 'number',
                'rating?': 'number',
              }),
            ).array(),
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/ratings/remove',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator(
      'json',
      type({
        'episodes?': type(
          type({
            'ids?': type({
              'imdb?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
          }),
        ).array(),
        'movies?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
            }),
            'title?': 'string',
            'year?': 'number',
          }),
        ).array(),
        'seasons?': type(
          type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
        ).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            seasons: type(
              type({ 'episodes?': type(type({ number: 'number' })).array(), number: 'number' }),
            ).array(),
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sync/ratings/:type/:rating',
    sValidator(
      'param',
      type({
        type: "'movies' | 'shows' | 'seasons' | 'episodes' | 'all'",
        rating: "'1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10'",
      }),
    ),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/recommendations',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator(
      'json',
      type({
        'movies?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
            }),
            'notes?': 'string',
            'title?': 'string',
            'year?': 'number',
          }),
        ).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            'notes?': 'string',
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/recommendations/remove',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator(
      'json',
      type({
        'movies?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
            }),
            'title?': 'string',
            'year?': 'number',
          }),
        ).array(),
        'shows?': type(
          type({
            'ids?': type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            'title?': 'string',
            'year?': 'number',
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/recommendations/reorder',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator('json', type({ 'rank?': 'number[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sync/recommendations/:type/:sort',
    sValidator(
      'param',
      type({ type: "'movies' | 'shows'", sort: "'rank' | 'added' | 'released' | 'title'" }),
    ),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sync/watched/:type',
    sValidator('param', type({ type: "'movies' | 'shows'" })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/watchlist',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator(
      'json',
      type({
        'episodes?': type(
          type({
            'ids?': type({
              'imdb?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
          }),
        ).array(),
        'movies?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
            }),
            'notes?': 'string',
            'title?': 'string',
            'year?': 'number',
          }),
        ).array(),
        'seasons?': type(
          type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
        ).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            'notes?': 'string',
            seasons: type(
              type({ 'episodes?': type(type({ number: 'number' })).array(), number: 'number' }),
            ).array(),
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/watchlist/remove',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator(
      'json',
      type({
        'episodes?': type(
          type({
            'ids?': type({
              'imdb?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
          }),
        ).array(),
        'movies?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
            }),
            'title?': 'string',
            'year?': 'number',
          }),
        ).array(),
        'seasons?': type(
          type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
        ).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            seasons: type(
              type({ 'episodes?': type(type({ number: 'number' })).array(), number: 'number' }),
            ).array(),
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sync/watchlist/reorder',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator('json', type({ 'rank?': 'number[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sync/watchlist/:type/:sort',
    sValidator(
      'param',
      type({
        type: "'movies' | 'shows' | 'seasons' | 'episodes'",
        sort: "'rank' | 'added' | 'released' | 'title'",
      }),
    ),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
