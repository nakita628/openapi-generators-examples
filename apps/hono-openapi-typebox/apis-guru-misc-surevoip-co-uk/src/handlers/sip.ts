import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const sipHandler = new Hono().get(
  '/sip',
  describeRoute({
    responses: { '200': { description: 'OK' } },
    summary: 'List all SIP accounts',
    tags: ['sip'],
  }),
  (c) => { throw new Error('Not implemented') },
)
