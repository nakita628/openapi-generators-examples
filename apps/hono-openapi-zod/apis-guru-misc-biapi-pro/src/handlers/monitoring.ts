import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const monitoringHandler = new Hono().get(
  '/monitoring',
  describeRoute({
    description: '',
    responses: { '200': { description: 'standard HTTP response' } },
    summary: 'get performances stats on this instance',
    tags: ['Administration'],
  }),
  validator(
    'query',
    z.object({
      period: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
