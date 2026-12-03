import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PaginatedConfigurationSerializerV2ListSchema } from '../components'

export const configurationsHandler = new Hono().get(
  '/configurations/',
  describeRoute({
    operationId: 'configurations_list',
    responses: {
      '200': {
        content: {
          'application/json; version=2.4.13': {
            schema: resolver(PaginatedConfigurationSerializerV2ListSchema),
          },
          'application/xlsx; version=2.4.13': {
            schema: resolver(PaginatedConfigurationSerializerV2ListSchema),
          },
        },
        description: '',
      },
    },
    security: [{ tokenAuth: [] }],
    tags: ['configurations'],
  }),
  validator(
    'query',
    type({
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xlsx'",
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
