import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const publickeyHandler = new Hono().get(
  '/publickey',
  describeRoute({
    description: '',
    responses: { '200': { description: 'standard HTTP response' } },
    summary: 'Get public encryption key of the API.',
    tags: ['Administration'],
  }),
  (c) => { throw new Error('Not implemented') },
)
