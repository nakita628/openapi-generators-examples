import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const authHandler = new Hono()
  .get('/Auth/Keys', (c) => { throw new Error('Not implemented') })
  .post(
    '/Auth/Keys',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app: Schema.String.annotate({
            description: 'Name of the app using the authentication key.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Auth/Keys/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String.annotate({ description: 'The access token to delete.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Auth/PasswordResetProviders', (c) => { throw new Error('Not implemented') })
  .get('/Auth/Providers', (c) => { throw new Error('Not implemented') })
