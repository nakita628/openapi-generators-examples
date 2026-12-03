import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { WannabeUserSchema } from '../components'

export const usersHandler = new Hono()
  .post(
    '/users',
    tbValidator(
      'query',
      Type.Object({
        invitationKey: Type.Optional(Type.String()),
        addonBetaInvitationKey: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        pass: Type.Optional(Type.String()),
        url_next: Type.Optional(Type.String()),
        terms: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', WannabeUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:id/applications',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/git-info',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
