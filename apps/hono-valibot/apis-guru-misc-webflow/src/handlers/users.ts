import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EmptySchema, PatchUserIdSchema, PostUsersSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator('query', v.partial(v.object({ nextToken: v.string(), maxResults: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PostUsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/users', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/users/:userId', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/users/:userId', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
  .options(
    '/users/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PatchUserIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
