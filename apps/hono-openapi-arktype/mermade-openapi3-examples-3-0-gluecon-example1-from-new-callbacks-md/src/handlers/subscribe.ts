import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const subscribeHandler = new Hono().post(
  '/subscribe',
  describeRoute({ responses: { '201': { description: 'Created subscription to webhook' } } }),
  validator('json', type({ 'url?': 'string.url' })),
  (c) => { throw new Error('Not implemented') },
)
