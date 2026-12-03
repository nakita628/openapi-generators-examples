import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const jsontoxmlHandler = new Hono().post(
  '/jsontoxml',
  describeRoute({ responses: { '200': { description: '' } } }),
  validator('json', z.string().default('{"foo":"bar"}')),
  (c) => { throw new Error('Not implemented') },
)
