import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const userHandler = new Hono()
  .get('/user', (c) => { throw new Error('Not implemented') })
  .get('/user/emails', (c) => { throw new Error('Not implemented') })
  .get(
    '/user/emails/:email',
    tbValidator('param', Type.Object({ email: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/permissions/repositories',
    tbValidator(
      'query',
      Type.Object({ q: Type.Optional(Type.String()), sort: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/permissions/workspaces',
    tbValidator(
      'query',
      Type.Object({ q: Type.Optional(Type.String()), sort: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
