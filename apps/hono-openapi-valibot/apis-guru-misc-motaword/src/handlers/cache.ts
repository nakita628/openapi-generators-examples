import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('param', v.object({ key: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
