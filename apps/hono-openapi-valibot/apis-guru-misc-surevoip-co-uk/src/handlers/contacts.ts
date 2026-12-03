import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const contactsHandler = new Hono().get(
  '/contacts',
  describeRoute({
    responses: { '200': { description: 'OK' } },
    summary: 'List contacts',
    tags: ['contacts'],
  }),
  (c) => { throw new Error('Not implemented') },
)
