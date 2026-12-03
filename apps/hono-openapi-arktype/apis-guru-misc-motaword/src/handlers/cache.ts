import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OperationStatusSchema } from '../components'

export const cacheHandler = new Hono().delete(
  '/cache/:key',
  describeRoute({
    operationId: 'deleteCache',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
        description: 'Operation status',
      },
    },
    summary: 'Clear cache by key',
  }),
  validator('param', type({ key: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
