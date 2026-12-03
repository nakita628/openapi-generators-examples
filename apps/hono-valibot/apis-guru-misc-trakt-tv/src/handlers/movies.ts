import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const moviesHandler = new Hono()
  .get(
    '/movies/anticipated',
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/boxoffice',
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/collected/:period',
    sValidator(
      'param',
      v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/played/:period',
    sValidator(
      'param',
      v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/popular',
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/recommended/:period',
    sValidator(
      'param',
      v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/trending',
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/updates/id/:start_date',
    sValidator('param', v.object({ start_date: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/updates/:start_date',
    sValidator('param', v.object({ start_date: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/watched/:period',
    sValidator(
      'param',
      v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/aliases',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/comments/:sort',
    sValidator(
      'param',
      v.object({
        id: v.string(),
        sort: v.picklist(['newest', 'oldest', 'likes', 'replies', 'highest', 'lowest', 'plays']),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/lists/:type/:sort',
    sValidator(
      'param',
      v.object({
        id: v.string(),
        type: v.picklist(['all', 'personal', 'official', 'watchlists', 'recommendations']),
        sort: v.picklist(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/people',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/ratings',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/related',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/releases/:country',
    sValidator('param', v.object({ id: v.string(), country: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/stats',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/studios',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/translations/:language',
    sValidator('param', v.object({ id: v.string(), language: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/movies/:id/watching',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
