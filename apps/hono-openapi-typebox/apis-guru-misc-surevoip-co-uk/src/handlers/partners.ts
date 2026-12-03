import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const partnersHandler = new Hono().get(
  '/partners',
  describeRoute({
    responses: { '200': { description: 'OK' } },
    summary: 'List SureVoIP Partner accounts',
    tags: ['partners'],
  }),
  (c) => { throw new Error('Not implemented') },
)
