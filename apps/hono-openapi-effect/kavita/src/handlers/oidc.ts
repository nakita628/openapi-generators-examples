import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const oidcHandler = new Hono()
  .get(
    '/Oidc/login',
    describeRoute({ tags: ['Oidc'], responses: { '200': { description: 'OK' } } }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          returnUrl: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('/'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Oidc/logout',
    describeRoute({ tags: ['Oidc'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
