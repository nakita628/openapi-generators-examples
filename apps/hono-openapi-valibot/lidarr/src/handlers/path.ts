import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const pathHandler = new Hono().get(
  '/:path',
  describeRoute({ tags: ['StaticResource'], responses: { '200': { description: 'OK' } } }),
  validator('param', v.object({ path: v.pipe(v.string(), v.regex(/^(?!(api|feed)\/).*/)) })),
  (c) => { throw new Error('Not implemented') },
)
