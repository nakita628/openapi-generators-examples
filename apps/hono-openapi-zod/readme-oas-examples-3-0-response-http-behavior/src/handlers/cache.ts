import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const cacheHandler = new Hono().get(
  '/cache',
  describeRoute({
    summary: 'Load a file with caching headers',
    description:
      'Making this request without these parameters should make an uncached request. When you provide `if-modified-since` or `if-none-match` you should return a `304 Not Modified`.',
    operationId: 'cached',
    responses: { default: { description: 'successful response' } },
    security: [{ api_key: [] }],
  }),
  validator(
    'header',
    z.object({
      'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
      'if-none-match': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
