import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const oidcHandler = new Hono()
  .get(
    '/Oidc/login',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          returnUrl: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('/'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Oidc/logout', (c) => { throw new Error('Not implemented') })
