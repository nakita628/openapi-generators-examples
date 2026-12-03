import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const batchHandler = new Hono().get(
  '/batch',
  describeRoute({
    operationId: 'getBatch',
    responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
    summary: 'getBatch()',
    tags: ['batch'],
  }),
  validator('query', v.object({ urls: v.string(), key: v.string(), token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
