import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const jsontoxmlHandler = new Hono().post(
  '/jsontoxml',
  describeRoute({ responses: { '200': { description: '' } } }),
  validator('json', v.optional(v.string(), '{"foo":"bar"}')),
  (c) => { throw new Error('Not implemented') },
)
