import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const setPublicStatusHandler = new Hono()
  .get(
    '/setPublicStatus',
    sValidator('query', type({ 'padID?': 'string', 'publicStatus?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setPublicStatus',
    sValidator('query', type({ 'padID?': 'string', 'publicStatus?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
