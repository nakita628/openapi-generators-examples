import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const healthzHandler = new Hono().get(
  '/healthz',
  describeRoute({
    summary: 'Healthcheck',
    operationId: 'healthcheck',
    description: 'Healthcheck for the gateway, indicates if the gateway is running and available',
    tags: ['internal'],
    responses: { '200': { description: 'Healthy' }, '500': { description: 'Not healthy' } },
  }),
  (c) => { throw new Error('Not implemented') },
)
