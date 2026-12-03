import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { UserSchema, _403Response } from '../components'

export const meHandler = new Hono().get(
  '/me',
  describeRoute({
    description: 'Gets the user that corresponds to the access token used in the request.',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
        },
        description: 'Success',
      },
      '403': _403Response,
    },
    summary: 'Get the authorised user',
    tags: ['Users'],
  }),
  (c) => { throw new Error('Not implemented') },
)
