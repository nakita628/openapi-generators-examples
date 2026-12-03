import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EmptySchema, PatchUserIdSchema, PostUsersSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator('query', type({ 'nextToken?': 'string', 'maxResults?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PostUsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/users', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/users/:userId', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/users/:userId', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .options(
    '/users/:userId',
    sValidator('param', type({ userId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId',
    sValidator('param', type({ userId: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PatchUserIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
