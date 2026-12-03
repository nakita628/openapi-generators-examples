import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ConnzResponseSchema } from '../components'

export const connzHandler = new Hono().get(
  '/connz',
  describeRoute({
    summary: 'Get Connection Information',
    description: 'Get detailed information about connections',
    tags: ['Monitoring'],
    responses: {
      '200': {
        description: 'Connection information',
        content: { 'application/json': { schema: resolver(ConnzResponseSchema) } },
      },
    },
  }),
  validator(
    'query',
    v.object({
      sort: v.optional(v.picklist(['in_msgs', 'out_msgs', 'in_bytes', 'out_bytes']), 'in_msgs'),
      offset: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      limit: v.pipe(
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
      uid: v.optional(v.string()),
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
