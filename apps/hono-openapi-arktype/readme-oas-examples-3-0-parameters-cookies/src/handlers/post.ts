import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const postHandler = new Hono().post(
  '/post',
  describeRoute({ responses: { '200': { description: 'OK' } } }),
  validator('cookie', type({ 'foo?': 'string', 'bar?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
