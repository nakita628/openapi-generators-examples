import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ReadySchema, ServerErrorResponse } from '../components'

export const readyHandler = new Hono().get(
  '/ready',
  describeRoute({
    operationId: 'GetReady',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ReadySchema) } },
        description: 'The instance is ready',
      },
      default: ServerErrorResponse,
    },
    summary: 'Get the readiness of an instance at startup',
    tags: ['Ready'],
  }),
  validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
