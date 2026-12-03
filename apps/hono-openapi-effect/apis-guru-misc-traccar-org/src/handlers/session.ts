import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { UserSchema } from '../components'

export const sessionHandler = new Hono()
  .get(
    '/session',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
          description: 'OK',
        },
        '404': { content: {}, description: 'Not Found' },
      },
      summary: 'Fetch Session information',
      tags: ['Session'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/session',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
      },
      summary: 'Create a new Session',
      tags: ['Session'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String, password: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/session',
    describeRoute({
      responses: { '204': { content: {}, description: 'No Content' } },
      summary: 'Close the Session',
      tags: ['Session'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
