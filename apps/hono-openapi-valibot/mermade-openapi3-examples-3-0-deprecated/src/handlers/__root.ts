import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({ deprecated: true, responses: { '200': { description: 'OK' } } }),
  validator(
    'query',
    v.partial(v.object({ test: v.pipe(v.string(), v.metadata({ deprecated: true })) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
