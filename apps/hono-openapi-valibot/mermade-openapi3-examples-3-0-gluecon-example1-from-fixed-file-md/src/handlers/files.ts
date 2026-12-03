import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const filesHandler = new Hono().put(
  '/files/:filename',
  describeRoute({ responses: { default: { description: 'OK' } } }),
  validator('param', v.object({ filename: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
