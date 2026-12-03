import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  CreateUserRequestBodySchema,
  LoginAdminRequestBodySchema,
  UpdateUserRequestBodySchema,
} from '../components'

export const usersHandler = new Hono()
  .post('/users', tbValidator('json', CreateUserRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/users/login', tbValidator('json', LoginAdminRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/users/logout', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:UserUsername',
    tbValidator('param', Type.Object({ UserUsername: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:UserUsername',
    tbValidator('param', Type.Object({ UserUsername: Type.String() })),
    tbValidator('json', UpdateUserRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:UserUsername',
    tbValidator('param', Type.Object({ UserUsername: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
