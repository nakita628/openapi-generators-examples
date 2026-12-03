import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(v.array(v.string())) } },
      },
      default: {
        description: 'Internal server error',
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
      },
    },
  }),
  validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
