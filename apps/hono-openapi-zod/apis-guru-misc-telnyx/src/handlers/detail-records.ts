import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DetailRecordsSearchResponseSchema } from '../components'

export const detailRecordsHandler = new Hono().get(
  '/detail_records',
  describeRoute({
    description: 'Search for any detail record across the Telnyx Platform',
    operationId: 'DetailRecordsSearch',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(DetailRecordsSearchResponseSchema) } },
        description: 'Successful',
      },
    },
    security: [{ bearerAuth: [] }],
    summary: 'Search detail records',
    tags: ['Detail Records'],
  }),
  validator(
    'query',
    z.object({
      'filter[record_type]': z.string(),
      'filter[date_range]': z.string().exactOptional(),
      filter: z.any().exactOptional(),
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(50),
        )
        .default(20)
        .exactOptional(),
      sort: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
