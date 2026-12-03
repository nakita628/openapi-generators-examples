import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const subscribeHandler = new Hono().post(
  '/subscribe',
  describeRoute({ responses: { '201': { description: 'Created subscription to webhook' } } }),
  validator('json', z.object({ url: z.url().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
