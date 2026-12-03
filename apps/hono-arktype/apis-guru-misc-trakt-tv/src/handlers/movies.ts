import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const moviesHandler = new Hono()
  .get(
    '/movies/anticipated',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/boxoffice',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/collected/:period',
    sValidator('param', type({ period: "'daily' | 'weekly' | 'monthly' | 'yearly' | 'all'" })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/played/:period',
    sValidator('param', type({ period: "'daily' | 'weekly' | 'monthly' | 'yearly' | 'all'" })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/popular',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/recommended/:period',
    sValidator('param', type({ period: "'daily' | 'weekly' | 'monthly' | 'yearly' | 'all'" })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/trending',
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/updates/id/:start_date',
    sValidator('param', type({ start_date: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/updates/:start_date',
    sValidator('param', type({ start_date: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/watched/:period',
    sValidator('param', type({ period: "'daily' | 'weekly' | 'monthly' | 'yearly' | 'all'" })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/aliases',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/comments/:sort',
    sValidator(
      'param',
      type({
        id: 'string',
        sort: "'newest' | 'oldest' | 'likes' | 'replies' | 'highest' | 'lowest' | 'plays'",
      }),
    ),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/lists/:type/:sort',
    sValidator(
      'param',
      type({
        id: 'string',
        type: "'all' | 'personal' | 'official' | 'watchlists' | 'recommendations'",
        sort: "'popular' | 'likes' | 'comments' | 'items' | 'added' | 'updated'",
      }),
    ),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/people',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/ratings',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/related',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/releases/:country',
    sValidator('param', type({ id: 'string', country: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/stats',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/studios',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/translations/:language',
    sValidator('param', type({ id: 'string', language: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/watching',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
