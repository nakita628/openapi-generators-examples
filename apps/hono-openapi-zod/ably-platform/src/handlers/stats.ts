import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorResponse } from '../components'

export const statsHandler = new Hono().get(
  '/stats',
  describeRoute({
    summary: 'Retrieve usage statistics for an application',
    operationId: 'getStats',
    description:
      'The Ably system can be queried to obtain usage statistics for a given application, and results are provided aggregated across all channels in use in the application in the specified period. Stats may be used to track usage against account quotas.',
    tags: ['Stats'],
    responses: {
      '2XX': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(z.object({})) } },
      },
      default: ErrorResponse,
    },
  }),
  validator(
    'query',
    z.object({
      format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
      start: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      end: z.string().default('now').exactOptional(),
      direction: z.enum(['forwards', 'backwards']).default('backwards').exactOptional(),
      unit: z.enum(['minute', 'hour', 'day', 'month']).default('minute').exactOptional(),
    }),
  ),
  validator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
