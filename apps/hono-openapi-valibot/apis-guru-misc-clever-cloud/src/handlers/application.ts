import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const applicationHandler = new Hono()
  .get(
    '/application/:appId/environment',
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all'] }),
    validator('param', v.object({ appId: v.string() })),
    validator('query', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/application/:appId/environment',
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all'] }),
    validator('param', v.object({ appId: v.string() })),
    validator('query', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
