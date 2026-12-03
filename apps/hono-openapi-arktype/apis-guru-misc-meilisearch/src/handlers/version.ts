import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const versionHandler = new Hono().get(
  '/version',
  describeRoute({
    description: 'Version',
    operationId: 'version',
    responses: { '200': { description: '' } },
    summary: 'Version',
    tags: ['Stats'],
  }),
  (c) => { throw new Error('Not implemented') },
)
