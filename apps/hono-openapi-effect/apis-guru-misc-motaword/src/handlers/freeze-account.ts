import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, OperationStatusSchema } from '../components'

export const freezeAccountHandler = new Hono().post(
  '/freeze-account',
  describeRoute({
    description:
      'Freeze your account temporarily, especially to stop receiving project notifications.',
    operationId: 'freezeAccount',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
          },
        },
        description: 'Successful operation',
      },
      '304': { description: 'Account is already frozen for notifications' },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'UserNotFound',
      },
    },
    summary: 'Freeze account',
    tags: ['User'],
  }),
  (c) => { throw new Error('Not implemented') },
)
