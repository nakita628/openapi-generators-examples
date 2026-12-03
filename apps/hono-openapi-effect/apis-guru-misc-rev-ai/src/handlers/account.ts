import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { AccountSchema } from '../components'

export const accountHandler = new Hono().get(
  '/account',
  describeRoute({
    description: "Get the developer's account information",
    operationId: 'GetAccount',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccountSchema)) },
        },
        description: 'Rev.ai Account',
      },
      '401': { $ref: '#/paths/~1jobs~1{id}/get/responses/401' },
    },
    summary: 'Get Account',
    tags: ['Account'],
  }),
  (c) => { throw new Error('Not implemented') },
)
