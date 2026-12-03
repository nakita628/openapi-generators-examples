import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, OperationStatusSchema } from '../components'

export const deleteAccountHandler = new Hono().delete(
  '/delete-account',
  describeRoute({
    description:
      'Delete your MotaWord account. Be careful; once deleted, you will not have access to MotaWord via API or your dashboards.',
    operationId: 'deleteAccount',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
          },
        },
        description: 'Successful operation',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'UserNotFound',
      },
    },
    summary: 'Delete your account',
    tags: ['User'],
  }),
  (c) => { throw new Error('Not implemented') },
)
