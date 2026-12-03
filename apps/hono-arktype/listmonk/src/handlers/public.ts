import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const publicHandler = new Hono()
  .get('/public/lists', (c) => { throw new Error('Not implemented') })
  .post(
    '/public/subscription',
    sValidator('json', type({ 'name?': 'string', 'email?': 'string', 'list_uuids?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
