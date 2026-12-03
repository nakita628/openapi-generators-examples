import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'sort?': "'in_msgs' | 'out_msgs' | 'in_bytes' | 'out_bytes'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'uid?': 'string',
      'node_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
