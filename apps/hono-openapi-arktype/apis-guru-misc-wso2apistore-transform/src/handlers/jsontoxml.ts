import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const jsontoxmlHandler = new Hono().post(
  '/jsontoxml',
  describeRoute({ responses: { '200': { description: '' } } }),
  validator('json', type('string')),
  (c) => { throw new Error('Not implemented') },
)
