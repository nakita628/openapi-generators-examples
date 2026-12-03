import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { GetSystemInfoResponseSchema, StatusSchema } from '../components'

export const systemInfoHandler = new Hono().get(
  '/system-info',
  describeRoute({
    tags: ['WorkflowService'],
    description: 'GetSystemInfo returns information about the system.',
    operationId: 'GetSystemInfo',
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(GetSystemInfoResponseSchema) } },
      },
      default: {
        description: 'Default error response',
        content: { 'application/json': { schema: resolver(StatusSchema) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
