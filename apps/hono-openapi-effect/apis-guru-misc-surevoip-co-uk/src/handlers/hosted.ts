import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const hostedHandler = new Hono().get(
  '/hosted',
  describeRoute({
    responses: { '200': { description: 'OK' } },
    summary: 'List Hosted VoIP domains',
    tags: ['hosted'],
  }),
  (c) => { throw new Error('Not implemented') },
)
