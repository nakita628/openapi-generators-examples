import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OperationSchema } from '../components'

export const operationHandler = new Hono().get(
  '/operation/:id',
  describeRoute({
    tags: ['operation'],
    responses: {
      '200': {
        description: '200',
        content: { 'application/json': { schema: resolver(OperationSchema) } },
      },
    },
    description: '',
    summary: 'Retrieve Operation details',
    operationId: 'get-operation',
  }),
  validator('param', type({ id: 'string.uuid' })),
  (c) => { throw new Error('Not implemented') },
)
