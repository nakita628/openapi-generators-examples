import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateUserRequestBodySchema,
  LoginAdminRequestBodySchema,
  UpdateUserRequestBodySchema,
} from '../components'

export const usersHandler = new Hono()
  .post('/users', sValidator('json', CreateUserRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/users/login', sValidator('json', LoginAdminRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/users/logout', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:UserUsername',
    sValidator('param', v.object({ UserUsername: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:UserUsername',
    sValidator('param', v.object({ UserUsername: v.string() })),
    sValidator('json', UpdateUserRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:UserUsername',
    sValidator('param', v.object({ UserUsername: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
