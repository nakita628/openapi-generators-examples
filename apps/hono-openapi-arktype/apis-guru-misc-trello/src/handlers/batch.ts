import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const batchHandler = new Hono().get(
  '/batch',
  describeRoute({
    operationId: 'getBatch',
    responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
    summary: 'getBatch()',
    tags: ['batch'],
  }),
  validator('query', type({ urls: 'string', key: 'string', token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
