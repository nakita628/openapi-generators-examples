import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const authHandler = new Hono()
  .get('/Auth/Keys', (c) => { throw new Error('Not implemented') })
  .post(
    '/Auth/Keys',
    sValidator(
      'query',
      type({ app: type('string').describe('Name of the app using the authentication key.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Auth/Keys/:key',
    sValidator('param', type({ key: type('string').describe('The access token to delete.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Auth/PasswordResetProviders', (c) => { throw new Error('Not implemented') })
  .get('/Auth/Providers', (c) => { throw new Error('Not implemented') })
