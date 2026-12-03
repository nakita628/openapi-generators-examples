import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const recommendationsHandler = new Hono()
  .get(
    '/recommendations/movies',
    sValidator(
      'query',
      type({ 'ignore_collected?': "'true' | 'false'", 'ignore_watchlisted?': "'true' | 'false'" }),
    ),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/recommendations/movies/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recommendations/shows',
    sValidator(
      'query',
      type({ 'ignore_collected?': "'true' | 'false'", 'ignore_watchlisted?': "'true' | 'false'" }),
    ),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/recommendations/shows/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
