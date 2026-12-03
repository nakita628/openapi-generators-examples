import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ConnzResponseSchema } from '../components'

export const connzHandler = new Hono().get(
  '/connz',
  describeRoute({
    summary: 'Get Connection Information',
    description: 'Get detailed information about connections',
    tags: ['Monitoring'],
    responses: {
      '200': {
        description: 'Connection information',
        content: { 'application/json': { schema: resolver(ConnzResponseSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({
      sort: z
        .enum(['in_msgs', 'out_msgs', 'in_bytes', 'out_bytes'])
        .default('in_msgs')
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      uid: z.string().exactOptional(),
      node_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
