import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema } from '../components'

export const resourcesHandler = new Hono().get(
  '/resources',
  describeRoute({
    operationId: 'GetResources',
    tags: ['Resources', 'System information endpoints'],
    summary: 'List all known resources',
    responses: {
      '200': {
        description: 'All resources targets',
        content: { 'application/json': { schema: resolver(z.array(z.string())) } },
      },
      default: {
        description: 'Internal server error',
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
      },
    },
  }),
  validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
