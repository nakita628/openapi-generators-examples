import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const areacodesHandler = new Hono().get(
  '/areacodes',
  describeRoute({
    responses: { '200': { description: 'OK' } },
    summary: 'List areacodes',
    tags: ['areacodes'],
  }),
  (c) => { throw new Error('Not implemented') },
)
