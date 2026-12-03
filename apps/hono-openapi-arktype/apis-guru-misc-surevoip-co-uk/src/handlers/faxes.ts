import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const faxesHandler = new Hono().get(
  '/faxes',
  describeRoute({
    responses: { '200': { description: 'OK' } },
    summary: 'List global ongoing faxes',
    tags: ['faxes'],
  }),
  (c) => { throw new Error('Not implemented') },
)
