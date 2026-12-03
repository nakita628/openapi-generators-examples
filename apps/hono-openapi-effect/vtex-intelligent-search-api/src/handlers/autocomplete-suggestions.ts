import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AutocompleteSearchSuggestionsSchema, ErrorSchema } from '../components'

export const autocompleteSuggestionsHandler = new Hono().get(
  '/autocomplete_suggestions',
  describeRoute({
    description: 'Lists the suggested terms and attributes similar to the search term.',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AutocompleteSearchSuggestionsSchema)),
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
    summary: 'Get list of suggested terms and attributes similar to the search term',
    tags: ['Autocomplete'],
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
