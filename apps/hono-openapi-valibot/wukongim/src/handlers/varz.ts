import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        show: v.optional(v.literal('conn')),
        conn_limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        node_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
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
