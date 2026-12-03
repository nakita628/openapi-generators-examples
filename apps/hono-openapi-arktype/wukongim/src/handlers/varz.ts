import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { VarzResponseSchema, SystemSettingsResponseSchema } from '../components'

export const varzHandler = new Hono()
  .get(
    '/varz',
    describeRoute({
      summary: 'Get System Variables',
      description: 'Get system variables and metrics',
      tags: ['Monitoring'],
      responses: {
        '200': {
          description: 'System variables and metrics',
          content: { 'application/json': { schema: resolver(VarzResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'show?': "'conn'",
        'conn_limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
  .get(
    '/varz/setting',
    describeRoute({
      summary: 'Get System Settings',
      description: 'Get system configuration settings',
      tags: ['Monitoring'],
      responses: {
        '200': {
          description: 'System settings',
          content: { 'application/json': { schema: resolver(SystemSettingsResponseSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
