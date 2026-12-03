import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EmptySchema, PatchUserIdSchema, PostUsersSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PostUsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/users', tbValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/users/:userId', tbValidator('param', Type.Object({ userId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/users/:userId', tbValidator('param', Type.Object({ userId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .options(
    '/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PatchUserIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
