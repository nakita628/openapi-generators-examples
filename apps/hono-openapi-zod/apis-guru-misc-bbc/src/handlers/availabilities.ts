import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorModelSchema, NitroSchema } from '../components'

export const availabilitiesHandler = new Hono().get(
  '/availabilities',
  describeRoute({
    description: 'Discover details of on-demand availability for programmes and their versions',
    operationId: 'listAvailability',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(NitroSchema) },
          'application/xml': { schema: resolver(NitroSchema) },
        },
        description: 'Nitro response',
      },
      default: {
        content: {
          'application/json': { schema: resolver(ErrorModelSchema) },
          'application/xml': { schema: resolver(ErrorModelSchema) },
        },
        description: 'Unexpected error',
      },
    },
    summary: 'Discover details of on-demand availability for programmes and their versions',
    tags: ['feeds'],
  }),
  validator(
    'query',
    z.object({
      sort: z.literal('scheduled_start').exactOptional(),
      sort_direction: z.enum(['ascending', 'descending']).exactOptional(),
      availability: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.literal('available')),
        )
        .exactOptional(),
      descendants_of: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .min(8),
          ),
        )
        .exactOptional(),
      media_set: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(10)
        .exactOptional(),
      territory: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['uk', 'nonuk', 'world'])),
        )
        .exactOptional(),
      debug: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
