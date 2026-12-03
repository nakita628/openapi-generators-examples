import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const authHandler = new Hono()
  .get('/Auth/Keys', (c) => { throw new Error('Not implemented') })
  .post(
    '/Auth/Keys',
    tbValidator(
      'query',
      Type.Object({
        app: Type.String({ description: 'Name of the app using the authentication key.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Auth/Keys/:key',
    tbValidator(
      'param',
      Type.Object({ key: Type.String({ description: 'The access token to delete.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Auth/PasswordResetProviders', (c) => { throw new Error('Not implemented') })
  .get('/Auth/Providers', (c) => { throw new Error('Not implemented') })
