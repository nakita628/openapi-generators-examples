import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CloudCostResponseSchema } from '../components'

export const cloudCostHandler = new Hono().get(
  '/cloudCost',
  describeRoute({
    summary: 'query for cloud provider billing data',
    description:
      'Retrieves non-K8s cloud provider costs via cloud integration. Requires `CLOUD_COST_ENABLED=true`; when disabled this route is not registered and requests return 404.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CloudCostResponseSchema) } },
      },
      '400': { description: 'Bad request — missing or invalid parameters' },
      '500': { description: 'Internal server error — the cloud cost query failed' },
    },
  }),
  validator('query', v.object({ window: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
