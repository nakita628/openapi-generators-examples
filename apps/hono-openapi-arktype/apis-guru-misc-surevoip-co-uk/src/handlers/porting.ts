import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const portingHandler = new Hono().get(
  '/porting',
  describeRoute({
    responses: { '200': { description: 'OK' } },
    summary: 'List ported numbers',
    tags: ['porting'],
  }),
  (c) => { throw new Error('Not implemented') },
)
