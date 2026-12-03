import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CongressionalRecordSchema } from '../components'

export const congressionalRecordHandler = new Hono().get(
  '/congressional-record',
  describeRoute({
    operationId: 'getCongressionalRecords',
    tags: ['congressional-record'],
    summary: 'Returns a list of congressional record issues sorted by most recent.',
    description: 'Returns a list of congressional record issues sorted by most recent.',
    responses: {
      '200': {
        description: 'Successful operation',
        content: {
          'application/json': { schema: resolver(CongressionalRecordSchema) },
          'application/xml': { schema: resolver(CongressionalRecordSchema) },
        },
      },
      '400': { description: 'Invalid status value' },
    },
  }),
  validator(
    'query',
    z.object({
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      y: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      m: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      d: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
