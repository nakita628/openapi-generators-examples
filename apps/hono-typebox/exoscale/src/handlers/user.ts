import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { IamRoleSchema } from '../components'

export const userHandler = new Hono()
  .put(
    '/user/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', Type.Object({ role: Type.Optional(IamRoleSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user', (c) => { throw new Error('Not implemented') })
  .post(
    '/user',
    tbValidator(
      'json',
      Type.Object({
        email: Type.String({ description: 'User Email' }),
        role: Type.Optional(IamRoleSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
