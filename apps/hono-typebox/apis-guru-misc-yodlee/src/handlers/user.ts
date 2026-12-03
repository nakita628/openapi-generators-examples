import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UpdateUserRequestSchema, UserRequestSchema } from '../components'

export const userHandler = new Hono()
  .get('/user', (c) => { throw new Error('Not implemented') })
  .put('/user', tbValidator('json', UpdateUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/user/accessTokens',
    tbValidator('query', Type.Object({ appIds: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/user/logout', (c) => { throw new Error('Not implemented') })
  .post('/user/register', tbValidator('json', UserRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/samlLogin',
    tbValidator(
      'query',
      Type.Object({
        issuer: Type.String(),
        samlResponse: Type.String(),
        source: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/unregister', (c) => { throw new Error('Not implemented') })
