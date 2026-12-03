import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const createGroupIfNotExistsForHandler = new Hono()
  .get(
    '/createGroupIfNotExistsFor',
    sValidator('query', type({ 'groupMapper?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createGroupIfNotExistsFor',
    sValidator('query', type({ 'groupMapper?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
