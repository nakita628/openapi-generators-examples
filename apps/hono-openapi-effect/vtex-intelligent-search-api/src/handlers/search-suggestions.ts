import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, SearchSuggestionsSchema } from '../components'

export const searchSuggestionsHandler = new Hono().get(
  '/search_suggestions',
  describeRoute({
    description: 'Lists suggested terms similar to the search term.',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SearchSuggestionsSchema)),
          },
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
    summary: 'Get list of suggested terms similar to the search term',
    tags: ['Product List Page'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        query: Schema.optionalKey(Schema.String),
        locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
