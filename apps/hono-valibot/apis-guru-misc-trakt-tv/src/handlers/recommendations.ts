import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const recommendationsHandler = new Hono()
  .get(
    '/recommendations/movies',
    sValidator(
      'query',
      v.partial(
        v.object({
          ignore_collected: v.picklist(['true', 'false']),
          ignore_watchlisted: v.picklist(['true', 'false']),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/recommendations/movies/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recommendations/shows',
    sValidator(
      'query',
      v.partial(
        v.object({
          ignore_collected: v.picklist(['true', 'false']),
          ignore_watchlisted: v.picklist(['true', 'false']),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/recommendations/shows/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
