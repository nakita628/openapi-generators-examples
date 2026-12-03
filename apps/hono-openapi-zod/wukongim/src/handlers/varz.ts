import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { VarzResponseSchema, SystemSettingsResponseSchema } from '../components'

export const varzHandler = new Hono()
  .get(
    '/varz',
    describeRoute({
      summary: 'Get System Variables',
      description: 'Get system variables and metrics',
      tags: ['Monitoring'],
      responses: {
        '200': {
          description: 'System variables and metrics',
          content: { 'application/json': { schema: resolver(VarzResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        show: z.literal('conn').exactOptional(),
        conn_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        node_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/varz/setting',
    describeRoute({
      summary: 'Get System Settings',
      description: 'Get system configuration settings',
      tags: ['Monitoring'],
      responses: {
        '200': {
          description: 'System settings',
          content: { 'application/json': { schema: resolver(SystemSettingsResponseSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
