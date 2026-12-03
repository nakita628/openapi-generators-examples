import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const opinionsHandler = new Hono().post(
  '/opinions',
  describeRoute({ responses: { '200': { description: 'OK' } } }),
  validator('json', v.string()),
  (c) => { throw new Error('Not implemented') },
)
