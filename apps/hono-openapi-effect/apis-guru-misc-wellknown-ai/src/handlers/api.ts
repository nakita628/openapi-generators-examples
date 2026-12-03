import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const apiHandler = new Hono().get(
  '/api/plugins',
  describeRoute({
    description:
      'Returns a list of Wellknown ai-plugins json objects from the Wellknown ai-plugins registry.',
    responses: { '200': { description: 'A list of Wellknown ai-plugins json objects.' } },
  }),
  (c) => { throw new Error('Not implemented') },
)
