import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, TopSearchesSchema } from '../components'

export const topSearchesHandler = new Hono().get(
  '/top_searches',
  describeRoute({
    description: 'Lists the 10 most searched terms.',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(TopSearchesSchema)) },
        },
        description: 'OK',
      },
      '5XX': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Server error.',
      },
    },
    summary: 'Get list of the 10 most searched terms',
    tags: ['Autocomplete'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ locale: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
