import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({ deprecated: true, responses: { '200': { description: 'OK' } } }),
  validator('query', type({ 'test?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
