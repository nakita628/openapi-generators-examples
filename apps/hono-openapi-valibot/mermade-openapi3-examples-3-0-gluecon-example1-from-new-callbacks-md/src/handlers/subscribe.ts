import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const subscribeHandler = new Hono().post(
  '/subscribe',
  describeRoute({ responses: { '201': { description: 'Created subscription to webhook' } } }),
  validator('json', v.partial(v.object({ url: v.pipe(v.string(), v.url()) }))),
  (c) => { throw new Error('Not implemented') },
)
