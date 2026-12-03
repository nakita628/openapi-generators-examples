import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pathHandler = new Hono()
  .get(
    '/:path',
    sValidator('param', type({ path: 'string' })),
    sValidator('query', type({ 'parameters?': 'unknown' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:path',
    sValidator('param', type({ path: 'string' })),
    sValidator('query', type({ 'parameters?': 'unknown' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path',
    sValidator('param', type({ path: 'string' })),
    sValidator('query', type({ 'parameters?': 'unknown' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:path',
    sValidator('param', type({ path: 'string' })),
    sValidator('query', type({ 'parameters?': 'unknown' })),
    (c) => { throw new Error('Not implemented') },
  )
