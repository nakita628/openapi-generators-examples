import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const authHandler = new Hono()
  .get('/Auth/Keys', (c) => { throw new Error('Not implemented') })
  .post(
    '/Auth/Keys',
    sValidator(
      'query',
      z.object({
        app: z.string().meta({ description: 'Name of the app using the authentication key.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Auth/Keys/:key',
    sValidator(
      'param',
      z.object({ key: z.string().meta({ description: 'The access token to delete.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Auth/PasswordResetProviders', (c) => { throw new Error('Not implemented') })
  .get('/Auth/Providers', (c) => { throw new Error('Not implemented') })
