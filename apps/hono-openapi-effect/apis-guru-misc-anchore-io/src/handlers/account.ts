import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { AccountSchema, ApiErrorResponseSchema } from '../components'

export const accountHandler = new Hono().get(
  '/account',
  describeRoute({
    operationId: 'get_users_account',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccountSchema)) },
        },
        description: "User details for caller's user",
      },
      '500': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
          },
        },
        description: 'Internal error',
      },
    },
    summary: 'List the account for the authenticated user',
    tags: ['Identity'],
  }),
  (c) => { throw new Error('Not implemented') },
)
