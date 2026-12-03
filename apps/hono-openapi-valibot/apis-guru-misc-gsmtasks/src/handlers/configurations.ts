import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        cursor: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.picklist(['json', 'xlsx']),
        page_size: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
