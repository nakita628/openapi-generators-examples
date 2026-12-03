import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const commentsHandler = new Hono()
  .post(
    '/comments',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator(
      'json',
      type({
        'comment?': 'string',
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
        'sharing?': type({ 'medium?': 'boolean', 'tumblr?': 'boolean', 'twitter?': 'boolean' }),
        'spoiler?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/recent/:comment_type/:type',
    sValidator(
      'param',
      type({
        comment_type: "'all' | 'reviews' | 'shouts'",
        type: "'all' | 'movies' | 'shows' | 'seasons' | 'episodes' | 'lists'",
      }),
    ),
    sValidator('query', type({ 'include_replies?': 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/trending/:comment_type/:type',
    sValidator(
      'param',
      type({
        comment_type: "'all' | 'reviews' | 'shouts'",
        type: "'all' | 'movies' | 'shows' | 'seasons' | 'episodes' | 'lists'",
      }),
    ),
    sValidator('query', type({ 'include_replies?': 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/updates/:comment_type/:type',
    sValidator(
      'param',
      type({
        comment_type: "'all' | 'reviews' | 'shouts'",
        type: "'all' | 'movies' | 'shows' | 'seasons' | 'episodes' | 'lists'",
      }),
    ),
    sValidator('query', type({ 'include_replies?': 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/comments/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator('json', type({ 'comment?': 'string', 'spoiler?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/comments/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:id/item',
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
  .post(
    '/comments/:id/like',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/comments/:id/like',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/:id/likes',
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
    '/comments/:id/replies',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/comments/:id/replies',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    sValidator('json', type({ 'comment?': 'string', 'spoiler?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
