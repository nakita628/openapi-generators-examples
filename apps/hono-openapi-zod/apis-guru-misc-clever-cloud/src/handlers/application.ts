import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const applicationHandler = new Hono()
  .get(
    '/application/:appId/environment',
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all'] }),
    validator('param', z.object({ appId: z.string() })),
    validator('query', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/application/:appId/environment',
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all'] }),
    validator('param', z.object({ appId: z.string() })),
    validator('query', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
