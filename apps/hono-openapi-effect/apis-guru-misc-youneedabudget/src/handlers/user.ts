import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorResponseSchema, UserResponseSchema } from '../components'

export const userHandler = new Hono().get(
  '/user',
  describeRoute({
    description: 'Returns authenticated user information',
    operationId: 'getUser',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserResponseSchema)) },
        },
        description: 'The user info',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
        },
        description: 'An error occurred',
      },
    },
    summary: 'User info',
    tags: ['User'],
  }),
  (c) => { throw new Error('Not implemented') },
)
