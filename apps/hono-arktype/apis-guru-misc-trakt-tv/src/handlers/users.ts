import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersHandler = new Hono()
  .get(
    '/users/hidden/:section',
    sValidator(
      'param',
      type({
        section:
          "'calendar' | 'progress_watched' | 'progress_watched_reset' | 'progress_collected' | 'recommendations' | 'comments'",
      }),
    ),
    sValidator('query', type({ 'type?': "'movie' | 'show' | 'season' | 'user'" })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/hidden/:section',
    sValidator(
      'param',
      type({
        section: "'calendar' | 'progress_watched' | 'progress_collected' | 'recommendations'",
      }),
    ),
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
        'seasons?': type(type({ 'ids?': type({ 'trakt?': 'number' }) })).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            'seasons?': type(type({ 'number?': 'number' })).array(),
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/hidden/:section/remove',
    sValidator(
      'param',
      type({
        section:
          "'calendar' | 'progress_watched' | 'progress_collected' | 'recommendations' | 'comments'",
      }),
    ),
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
        'seasons?': type(type({ 'ids?': type({ 'trakt?': 'number' }) })).array(),
        'shows?': type(
          type({
            ids: type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
              'tvdb?': 'number',
            }),
            'seasons?': type(type({ 'number?': 'number' })).array(),
            title: 'string',
            year: 'number',
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/requests',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/requests/following',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/requests/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/requests/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/saved_filters/:section',
    sValidator('param', type({ section: "'movies' | 'shows' | 'calendars' | 'search'" })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/settings',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/collection/:type',
    sValidator('param', type({ id: 'string', type: "'movies' | 'shows'" })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/comments/:comment_type/:type',
    sValidator(
      'param',
      type({
        id: 'string',
        comment_type: "'all' | 'reviews' | 'shouts'",
        type: "'all' | 'movies' | 'shows' | 'seasons' | 'episodes' | 'lists'",
      }),
    ),
    sValidator('query', type({ 'include_replies?': "'true' | 'false' | 'only'" })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/follow',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/follow',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/followers',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/following',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/friends',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/history/:type/:item_id',
    sValidator(
      'param',
      type({
        id: 'string',
        type: "'movies' | 'shows' | 'seasons' | 'episodes'",
        item_id: type('string').pipe((data, ctx) => {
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
    '/users/:id/likes/:type',
    sValidator('param', type({ id: 'string', type: "'comments' | 'lists'" })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/lists',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator(
      'json',
      type({
        'allow_comments?': 'boolean',
        'description?': 'string',
        'display_numbers?': 'boolean',
        'name?': 'string',
        'privacy?': 'string',
        'sort_by?': 'string',
        'sort_how?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists/collaborations',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/lists/reorder',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator('json', type({ 'rank?': 'number[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists/:list_id',
    sValidator('param', type({ id: 'string', list_id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/lists/:list_id',
    sValidator('param', type({ id: 'string', list_id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator(
      'json',
      type({
        'display_numbers?': 'boolean',
        'name?': 'string',
        'privacy?': 'string',
        'sort_by?': 'string',
        'sort_how?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/lists/:list_id',
    sValidator('param', type({ id: 'string', list_id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists/:list_id/comments/:sort',
    sValidator(
      'param',
      type({ id: 'string', list_id: 'string', sort: "'newest' | 'oldest' | 'likes' | 'replies'" }),
    ),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/lists/:list_id/items',
    sValidator('param', type({ id: 'string', list_id: 'string' })),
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
          type({ ids: type({ 'imdb?': 'string', 'trakt?': 'number' }), 'notes?': 'string' }),
        ).array(),
        'people?': type(
          type({
            'ids?': type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
            }),
            'name?': 'string',
          }),
        ).array(),
        'seasons?': type(
          type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
        ).array(),
        'shows?': type(
          type({
            ids: type({ 'trakt?': 'number' }),
            'notes?': 'string',
            seasons: type(
              type({ 'episodes?': type(type({ number: 'number' })).array(), number: 'number' }),
            ).array(),
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/lists/:list_id/items/remove',
    sValidator('param', type({ id: 'string', list_id: 'string' })),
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
        'movies?': type(type({ ids: type({ 'imdb?': 'string', 'trakt?': 'number' }) })).array(),
        'people?': type(
          type({
            'ids?': type({
              'imdb?': 'string',
              'slug?': 'string',
              'tmdb?': 'number',
              'trakt?': 'number',
            }),
            'name?': 'string',
          }),
        ).array(),
        'seasons?': type(
          type({ 'ids?': type({ 'tmdb?': 'number', 'trakt?': 'number', 'tvdb?': 'number' }) }),
        ).array(),
        'shows?': type(
          type({
            ids: type({ 'trakt?': 'number' }),
            seasons: type(
              type({ 'episodes?': type(type({ number: 'number' })).array(), number: 'number' }),
            ).array(),
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/lists/:list_id/items/reorder',
    sValidator('param', type({ id: 'string', list_id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator('json', type({ 'rank?': 'number[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists/:list_id/items/:type',
    sValidator(
      'param',
      type({
        id: 'string',
        list_id: 'string',
        type: "'movie' | 'show' | 'season' | 'episode' | 'person'",
      }),
    ),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/lists/:list_id/like',
    sValidator('param', type({ id: 'string', list_id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/lists/:list_id/like',
    sValidator('param', type({ id: 'string', list_id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/lists/:list_id/likes',
    sValidator('param', type({ id: 'string', list_id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/ratings/:type/:rating',
    sValidator(
      'param',
      type({
        id: 'string',
        type: "'movies' | 'shows' | 'seasons' | 'episodes' | 'all'",
        rating: "'1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10'",
      }),
    ),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/recommendations/:type/:sort',
    sValidator(
      'param',
      type({
        id: 'string',
        type: "'movies' | 'shows'",
        sort: "'rank' | 'added' | 'released' | 'title'",
      }),
    ),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/stats',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/watched/:type',
    sValidator('param', type({ id: 'string', type: "'movies' | 'shows'" })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/watching',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/watchlist/:type/:sort',
    sValidator(
      'param',
      type({
        id: 'string',
        type: "'movies' | 'shows' | 'seasons' | 'episodes'",
        sort: "'rank' | 'added' | 'released' | 'title'",
      }),
    ),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
