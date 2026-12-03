import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DbaasServiceLogsSchema, EnumSortOrderSchema } from '../components'

export const dbaasServiceLogsHandler = new Hono().post(
  '/dbaas-service-logs/:service-name',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: { 'application/json': { schema: resolver(DbaasServiceLogsSchema) } },
      },
    },
    description: 'Get logs of DBaaS service',
    summary: 'Get logs of DBaaS service',
    operationId: 'get-dbaas-service-logs',
  }),
  validator('param', type({ 'service-name': 'string' })),
  validator(
    'json',
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500'))
        .describe('How many log entries to receive at most, up to 500 (default: 100)'),
      'sort-order?': EnumSortOrderSchema.describe('Sort order for log messages (default: desc)'),
      'offset?': type('string').describe('Opaque offset identifier'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
