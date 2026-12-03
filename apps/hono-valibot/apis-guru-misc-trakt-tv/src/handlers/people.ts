import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const peopleHandler = new Hono()
  .get(
    '/people/updates/id/:start_date',
    sValidator('param', v.object({ start_date: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/people/updates/:start_date',
    sValidator('param', v.object({ start_date: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/people/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/people/:id/lists/:type/:sort',
    sValidator(
      'param',
      v.object({
        id: v.string(),
        type: v.picklist(['all', 'personal', 'official']),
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
    '/people/:id/movies',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/people/:id/shows',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
