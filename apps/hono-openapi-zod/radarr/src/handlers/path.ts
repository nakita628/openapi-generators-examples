import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const pathHandler = new Hono().get(
  '/:path',
  describeRoute({ tags: ['StaticResource'], responses: { '200': { description: 'OK' } } }),
  validator('param', z.object({ path: z.string().regex(/^(?!(api|feed)\/).*/) })),
  (c) => { throw new Error('Not implemented') },
)
