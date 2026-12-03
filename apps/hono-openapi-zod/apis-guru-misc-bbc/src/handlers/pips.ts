import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorModelSchema, NitroSchema } from '../components'

export const pipsHandler = new Hono().get(
  '/pips',
  describeRoute({
    description: 'Look inside pips entities',
    operationId: 'listPips',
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
    summary: 'Look inside pips entities',
    tags: ['feeds'],
  }),
  validator(
    'query',
    z.object({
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
      q: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
