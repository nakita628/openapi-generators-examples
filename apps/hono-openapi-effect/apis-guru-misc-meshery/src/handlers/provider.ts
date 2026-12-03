import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const providerHandler = new Hono().get(
  '/provider',
  describeRoute({
    description: 'Servers providers UI',
    operationId: 'idProvider',
    responses: { '200': { description: '' } },
    summary: 'Handle GET request to provider UI',
    tags: ['ProvidersAPI'],
  }),
  (c) => { throw new Error('Not implemented') },
)
