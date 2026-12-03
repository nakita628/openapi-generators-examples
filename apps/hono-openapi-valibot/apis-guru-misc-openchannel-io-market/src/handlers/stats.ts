import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { TotalSchema } from '../components'

export const statsHandler = new Hono()
  .post(
    '/stats/increment/:field',
    describeRoute({
      description: 'increment a statistics field',
      responses: { default: { description: 'OK' } },
      summary: 'Increments a statistics field',
      tags: ['stats: Find marketplace statistics'],
    }),
    validator('param', v.object({ field: v.string() })),
    validator(
      'query',
      v.object({
        appId: v.string(),
        userId: v.optional(v.string()),
        value: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        date: v.optional(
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
    '/stats/series/:period/:fields',
    describeRoute({
      description:
        'Return a timeseries nested array containing date and value. Example: [[1406520000000,2],[1406606400000,34],[1406692800000,245],...]',
      responses: {
        default: {
          content: { '*/*': { schema: resolver(v.array(v.array(v.object({})))) } },
          description: 'OK',
        },
      },
      summary: 'Return a timeseries for a particular field',
      tags: ['stats: Find marketplace statistics'],
    }),
    validator('param', v.object({ period: v.picklist(['day', 'month']), fields: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          start: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          end: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          query: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/total',
    describeRoute({
      responses: {
        default: { content: { '*/*': { schema: resolver(TotalSchema) } }, description: 'OK' },
      },
      summary: 'Returns the total number of events for a particular field.',
      tags: ['stats: Find marketplace statistics'],
    }),
    validator(
      'query',
      v.object({
        fields: v.string(),
        query: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        end: v.optional(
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
