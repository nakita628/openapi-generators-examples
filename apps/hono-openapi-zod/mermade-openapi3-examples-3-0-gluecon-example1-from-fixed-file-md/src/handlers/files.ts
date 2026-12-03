import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const filesHandler = new Hono().put(
  '/files/:filename',
  describeRoute({ responses: { default: { description: 'OK' } } }),
  validator('param', z.object({ filename: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
