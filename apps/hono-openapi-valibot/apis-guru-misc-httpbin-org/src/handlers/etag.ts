import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const etagHandler = new Hono().get(
  '/etag/:etag',
  describeRoute({
    responses: { '200': { description: 'Normal response' }, '412': { description: 'match' } },
    summary:
      'Assumes the resource has the given etag and responds to If-None-Match and If-Match headers appropriately.',
    tags: ['Response inspection'],
  }),
  validator('param', v.object({ etag: v.string() })),
  validator('header', v.partial(v.object({ 'if-none-match': v.string(), 'if-match': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
