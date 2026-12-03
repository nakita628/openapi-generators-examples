import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const groupsHandler = new Hono()
  .get('/groups/:group', sValidator('param', type({ group: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/groups/:group/scores',
    sValidator('param', type({ group: 'string' })),
    sValidator('query', type({ 'parent?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group/users',
    sValidator('param', type({ group: 'string' })),
    sValidator('query', type({ 'source?': "'googleClassroom' | 'microsoftGraph' | 'clever'" })),
    (c) => { throw new Error('Not implemented') },
  )
