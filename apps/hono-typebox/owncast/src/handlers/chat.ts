import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { MessageVisibilityUpdateSchema } from '../components'

export const chatHandler = new Hono()
  .get('/chat', tbValidator('query', Type.Object({ accessToken: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/chat/register',
    tbValidator('header', Type.Object({ 'x-forwarded-user': Type.Optional(Type.String()) })),
    tbValidator('json', Type.Object({ displayName: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/chat/register', (c) => { throw new Error('Not implemented') })
  .post(
    '/chat/messagevisibility',
    tbValidator('query', Type.Object({ accessToken: Type.String() })),
    tbValidator('json', MessageVisibilityUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/users/setenabled',
    tbValidator('query', Type.Object({ accessToken: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ userId: Type.Optional(Type.String()), enabled: Type.Optional(Type.Boolean()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
