import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'filter[record_type]': v.string(),
      'filter[date_range]': v.optional(v.string()),
      filter: v.optional(v.any()),
      'page[number]': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      'page[size]': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(50),
          ),
          '20',
        ),
        v.metadata({ default: 20 }),
      ),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
