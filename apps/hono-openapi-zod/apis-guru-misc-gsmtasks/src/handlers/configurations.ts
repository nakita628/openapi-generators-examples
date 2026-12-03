import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      cursor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
