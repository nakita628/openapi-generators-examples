import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { ErrorSchema, OperationStatusSchema } from '../components'

export const makeProofreaderHandler = new Hono().post(
  '/make-proofreader',
  describeRoute({
    operationId: 'makeProofreader',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
        description: 'Successful operation',
      },
      '304': { description: 'Vendor is already a proofreader' },
      '400': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'VendorNotFound',
      },
    },
    tags: ['User'],
  }),
  (c) => { throw new Error('Not implemented') },
)
