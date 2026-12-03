import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const digestAuthHandler = new Hono()
  .get(
    '/digest-auth/:qop/:user/:passwd',
    describeRoute({
      responses: {
        '200': { description: 'Sucessful authentication.' },
        '401': { description: 'Unsuccessful authentication.' },
      },
      summary: 'Prompts the user for authorization using Digest Auth.',
      tags: ['Auth'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ qop: Schema.String, user: Schema.String, passwd: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/digest-auth/:qop/:user/:passwd/:algorithm',
    describeRoute({
      responses: {
        '200': { description: 'Sucessful authentication.' },
        '401': { description: 'Unsuccessful authentication.' },
      },
      summary: 'Prompts the user for authorization using Digest Auth + Algorithm.',
      tags: ['Auth'],
    }),
    validator(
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
    describeRoute({
      description: 'allow settings the stale_after argument.\n',
      responses: {
        '200': { description: 'Sucessful authentication.' },
        '401': { description: 'Unsuccessful authentication.' },
      },
      summary: 'Prompts the user for authorization using Digest Auth + Algorithm.',
      tags: ['Auth'],
    }),
    validator(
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
