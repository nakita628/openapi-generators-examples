import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorConflictSchema, ErrorNotFoundSchema, FormattedApiPluginSchema } from '../components'

export const pluginsHandler = new Hono().get(
  '/plugins/:slug',
  describeRoute({
    operationId: 'getPlugin',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(FormattedApiPluginSchema) } },
        description: 'OK',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ErrorNotFoundSchema) } },
        description: 'Element not found',
      },
      '409': {
        content: { 'application/json': { schema: resolver(ErrorConflictSchema) } },
        description: 'Invalid arguments: wrong or missing parameters',
      },
    },
    summary: 'Fetches a plugin by slug or id',
    tags: ['plugins'],
  }),
  validator('param', type({ slug: 'string' })),
  validator('query', type({ 'version?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
