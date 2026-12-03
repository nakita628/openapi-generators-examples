import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { IblSchema } from '../components'

export const groupsHandler = new Hono()
  .get(
    '/groups/popular/episodes',
    describeRoute({
      description: 'Get programmes popular',
      operationId: 'Get_Programmes popular_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IblSchema) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get programmes popular',
      tags: ['Episodes'],
    }),
    validator(
      'query',
      z.object({
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        page: z.coerce.bigint().pipe(z.int64()),
        per_page: z.coerce.bigint().pipe(z.int64()),
        initial_child_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(4),
          )
          .default(4),
        sort: z.string(),
        sort_direction: z.enum(['asc', 'desc']),
        availability: z.enum(['all', 'available']).default('available'),
        mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:pid/episodes',
    describeRoute({
      description: 'Get episodes by group, brand or series',
      operationId: 'Get_Episodes by group_',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IblSchema) } },
          description: 'Default response',
        },
      },
      security: [],
      summary: 'Get episodes by group, brand or series',
      tags: ['Episodes'],
    }),
    validator(
      'param',
      z.object({
        pid: z
          .string()
          .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
          .min(8),
      }),
    ),
    validator(
      'query',
      z.object({
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        page: z.coerce.bigint().pipe(z.int64()),
        per_page: z.coerce.bigint().pipe(z.int64()),
        initial_child_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(4),
          )
          .default(4),
        sort: z.string(),
        sort_direction: z.enum(['asc', 'desc']),
        availability: z.enum(['all', 'available']).default('available'),
        mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
