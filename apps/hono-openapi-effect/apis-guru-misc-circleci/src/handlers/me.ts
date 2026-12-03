import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { UserSchema } from '../components'

export const meHandler = new Hono().get(
  '/me',
  describeRoute({
    description: 'Provides information about the signed in user.\n',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
        },
        description: 'signed in user',
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
