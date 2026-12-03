import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AutocompleteSearchSuggestionsSchema, ErrorSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const autocompleteSuggestionsHandler = new Hono().get(
  '/autocomplete_suggestions',
  describeRoute({
    description: 'Lists the suggested terms and attributes similar to the search term.',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AutocompleteSearchSuggestionsSchema)),
          },
        },
        description: 'OK',
      },
      '5XX': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'Server error.',
      },
    },
    summary: 'Get list of suggested terms and attributes similar to the search term',
    tags: ['Autocomplete'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        query: Type.Optional(Type.String()),
        locale: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
