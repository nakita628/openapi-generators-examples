import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessDeniedSchema,
  ForbiddenSchema,
  StopScreenshotNotFoundSchema,
  StopScreenshotSuccessSchema,
} from '../components'

export const stopHandler = new Hono().put(
  '/stop/:test_id',
  describeRoute({
    description: 'Stop specified screenshot test',
    operationId: 'stop screenshots test',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(StopScreenshotSuccessSchema) } },
        description: 'successful operation',
      },
      '401': {
        content: { 'application/json': { schema: resolver(AccessDeniedSchema) } },
        description: 'Access denied. Auth error.',
      },
      '403': {
        content: { 'application/json': { schema: resolver(ForbiddenSchema) } },
        description: 'Access denied. Auth error.',
      },
      '404': {
        content: { 'application/json': { schema: resolver(StopScreenshotNotFoundSchema) } },
        description: 'Resource not found',
      },
    },
    security: [{ basicAuth: [] }],
    summary: 'Stop specified screenshot test',
    tags: ['Stop Screenshot Test'],
  }),
  validator('param', v.object({ test_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
