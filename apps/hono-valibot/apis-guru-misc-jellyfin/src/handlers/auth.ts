import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const authHandler = new Hono()
  .get('/Auth/Keys', (c) => { throw new Error('Not implemented') })
  .post(
    '/Auth/Keys',
    sValidator(
      'query',
      v.object({
        app: v.pipe(v.string(), v.description('Name of the app using the authentication key.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Auth/Keys/:key',
    sValidator(
      'param',
      v.object({ key: v.pipe(v.string(), v.description('The access token to delete.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Auth/PasswordResetProviders', (c) => { throw new Error('Not implemented') })
  .get('/Auth/Providers', (c) => { throw new Error('Not implemented') })
