import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema } from '../components'

export const clickstreamHandler = new Hono().get(
  '/clickstream',
  describeRoute({
    deprecated: false,
    operationId: 'ClickStream_Get',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema),
          },
          'text/json': {
            schema: resolver(ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema),
          },
        },
        description: '',
      },
      '401': { description: 'Unauthorized' },
      '500': { description: 'Internal Server Error' },
    },
    summary: 'Retrieve the latest list of events of this account. Limited to last 100.',
    tags: ['ClickStream'],
  }),
  validator(
    'query',
    v.object({
      group: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      datapoint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      conversion: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      pageSize: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '50',
        ),
        v.metadata({ default: 50 }),
      ),
      filter: v.optional(v.picklist(['', 'spiders', 'uniques', 'nonuniques', 'conversions'])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
