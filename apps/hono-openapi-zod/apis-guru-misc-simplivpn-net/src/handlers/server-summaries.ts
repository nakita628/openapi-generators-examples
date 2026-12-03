import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const serverSummariesHandler = new Hono().get(
  '/server-summaries',
  describeRoute({
    operationId: 'GetServerSummaries',
    responses: { '200': { description: 'Success' } },
    tags: ['SimpliVPNAPI'],
  }),
  (c) => { throw new Error('Not implemented') },
)
