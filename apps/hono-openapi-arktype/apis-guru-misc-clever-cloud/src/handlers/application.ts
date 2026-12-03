import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const applicationHandler = new Hono()
  .get(
    '/application/:appId/environment',
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all'] }),
    validator('param', type({ appId: 'string' })),
    validator('query', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/application/:appId/environment',
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all'] }),
    validator('param', type({ appId: 'string' })),
    validator('query', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
