import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const opinionsHandler = new Hono().post(
  '/opinions',
  describeRoute({ responses: { '200': { description: 'OK' } } }),
  validator('json', type('string')),
  (c) => { throw new Error('Not implemented') },
)
