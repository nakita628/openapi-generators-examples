import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const smsHandler = new Hono().get(
  '/sms',
  describeRoute({
    responses: { '200': { description: 'OK' } },
    summary: 'List SMS',
    tags: ['sms'],
  }),
  (c) => { throw new Error('Not implemented') },
)
