import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const _20Handler = new Hono()
  .get('/2.0/users/:username', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/2.0/repositories/:username', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/2.0/repositories/:username/:slug',
    sValidator('param', type({ username: 'string', slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2.0/repositories/:username/:slug/pullrequests',
    sValidator('param', type({ username: 'string', slug: 'string' })),
    sValidator('query', type({ 'state?': "'open' | 'merged' | 'declined'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2.0/repositories/:username/:slug/pullrequests/:pid',
    sValidator('param', type({ username: 'string', slug: 'string', pid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2.0/repositories/:username/:slug/pullrequests/:pid/merge',
    sValidator('param', type({ username: 'string', slug: 'string', pid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
