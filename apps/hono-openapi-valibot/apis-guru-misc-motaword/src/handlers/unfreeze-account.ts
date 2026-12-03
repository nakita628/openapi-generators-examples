import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { ErrorSchema, OperationStatusSchema } from '../components'

export const unfreezeAccountHandler = new Hono().post(
  '/unfreeze-account',
  describeRoute({
    description: 'Reactive your account to start receiving notifications.',
    operationId: 'unfreezeAccount',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
        description: 'Successful operation',
      },
      '304': { description: 'Account is already unfrozen for notifications' },
      '404': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'UserNotFound',
      },
    },
    summary: 'Defreeze your account',
    tags: ['User'],
  }),
  (c) => { throw new Error('Not implemented') },
)
