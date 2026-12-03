import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const serversHandler = new Hono().get(
  '/servers',
  describeRoute({
    operationId: 'GetServers',
    responses: { '200': { description: 'Success' } },
    tags: ['SimpliVPNAPI'],
  }),
  (c) => { throw new Error('Not implemented') },
)
