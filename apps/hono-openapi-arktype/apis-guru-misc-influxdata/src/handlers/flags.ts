import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, FlagsSchema } from '../components'

export const flagsHandler = new Hono().get(
  '/flags',
  describeRoute({
    operationId: 'GetFlags',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(FlagsSchema) } },
        description: 'Feature flags for the currently authenticated user',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Unexpected error',
      },
    },
    summary: 'Return the feature flags for the currently authenticated user',
    tags: ['Users'],
  }),
  validator('header', type({ 'zap-trace-span?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
