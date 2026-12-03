import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const peopleHandler = new Hono()
  .get(
    '/people/updates/id/:start_date',
    sValidator('param', type({ start_date: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/people/updates/:start_date',
    sValidator('param', type({ start_date: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/people/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/people/:id/lists/:type/:sort',
    sValidator(
      'param',
      type({
        id: 'string',
        type: "'all' | 'personal' | 'official'",
        sort: "'popular' | 'likes' | 'comments' | 'items' | 'added' | 'updated'",
      }),
    ),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/people/:id/movies',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/people/:id/shows',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
