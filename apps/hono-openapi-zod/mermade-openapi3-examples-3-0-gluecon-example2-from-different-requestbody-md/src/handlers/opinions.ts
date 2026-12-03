import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const opinionsHandler = new Hono().post(
  '/opinions',
  describeRoute({ responses: { '200': { description: 'OK' } } }),
  validator('json', z.string()),
  (c) => { throw new Error('Not implemented') },
)
