import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const digestAuthHandler = new Hono()
  .get(
    '/digest-auth/:qop/:user/:passwd',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ qop: Schema.String, user: Schema.String, passwd: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/digest-auth/:qop/:user/:passwd/:algorithm',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          qop: Schema.String,
          user: Schema.String,
          passwd: Schema.String,
          algorithm: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('MD5'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/digest-auth/:qop/:user/:passwd/:algorithm/:stale_after',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          qop: Schema.String,
          user: Schema.String,
          passwd: Schema.String,
          algorithm: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('MD5'))),
          stale_after: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('never'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
