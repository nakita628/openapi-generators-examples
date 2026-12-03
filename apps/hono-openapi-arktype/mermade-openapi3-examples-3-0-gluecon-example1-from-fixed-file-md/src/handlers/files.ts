import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const filesHandler = new Hono().put(
  '/files/:filename',
  describeRoute({ responses: { default: { description: 'OK' } } }),
  validator('param', type({ filename: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
