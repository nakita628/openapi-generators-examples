import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema } from '../components'

export const asyncHandler = new Hono().get(
  '/async/download',
  describeRoute({
    description:
      'Download the result of an async operation that you have requested in other endpoints.',
    operationId: 'downloadAsync',
    responses: {
      '200': {
        content: { 'application/octet-stream': { schema: resolver(v.file()) } },
        description: 'File',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'ProjectNotFound',
      },
    },
    summary: 'Download result of an async operation',
    tags: ['Async'],
  }),
  validator('query', v.object({ async_request_key: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
