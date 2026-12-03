import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const encodingHandler = new Hono().get(
  '/encoding/utf8',
  describeRoute({
    responses: { '200': { description: 'Encoded UTF-8 content.' } },
    summary: 'Returns a UTF-8 encoded body.',
    tags: ['Response formats'],
  }),
  (c) => { throw new Error('Not implemented') },
)
