import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const etagHandler = new Hono().get(
  '/etag/:etag',
  describeRoute({
    responses: { '200': { description: 'Normal response' }, '412': { description: 'match' } },
    summary:
      'Assumes the resource has the given etag and responds to If-None-Match and If-Match headers appropriately.',
    tags: ['Response inspection'],
  }),
  validator('param', z.object({ etag: z.string() })),
  validator(
    'header',
    z.object({
      'if-none-match': z.string().exactOptional(),
      'if-match': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
