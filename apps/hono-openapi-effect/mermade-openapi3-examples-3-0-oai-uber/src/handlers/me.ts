import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ProfileSchema, ErrorSchema } from '../components'

export const meHandler = new Hono().get(
  '/me',
  describeRoute({
    summary: 'User Profile',
    description:
      'The User Profile endpoint returns information about the Uber user that has authorized with the application.',
    tags: ['User'],
    responses: {
      '200': {
        description: 'Profile information for a user',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProfileSchema)) },
        },
      },
      default: {
        description: 'Unexpected error',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
