import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({ tags: ['StaticResource'], responses: { '200': { description: 'OK' } } }),
  validator('param', v.object({ path: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
