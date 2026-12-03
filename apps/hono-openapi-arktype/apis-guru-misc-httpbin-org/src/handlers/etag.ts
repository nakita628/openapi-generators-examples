import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const etagHandler = new Hono().get(
  '/etag/:etag',
  describeRoute({
    responses: { '200': { description: 'Normal response' }, '412': { description: 'match' } },
    summary:
      'Assumes the resource has the given etag and responds to If-None-Match and If-Match headers appropriately.',
    tags: ['Response inspection'],
  }),
  validator('param', type({ etag: 'string' })),
  validator('header', type({ 'if-none-match?': 'string', 'if-match?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
