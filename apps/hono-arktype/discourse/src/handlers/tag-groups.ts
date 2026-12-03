import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const tagGroupsHandler = new Hono()
  .get('/tag_groups/:id.json', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/tag_groups/:id.json',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
