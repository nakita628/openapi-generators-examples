import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const pluginsHandler = new Hono().get(
  '/plugins',
  describeRoute({
    description: 'List all the Wellknown AI Plugins. Returns ai-plugin.json objects in an array',
    operationId: 'getProvider',
    responses: { '200': { description: 'OK' } },
    summary: 'List all the Wellknown AI Plugins.',
    tags: ['Plugins'],
  }),
  (c) => { throw new Error('Not implemented') },
)
