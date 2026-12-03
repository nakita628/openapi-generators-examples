import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AutocompleteRequestSchema, ErrorResponseSchema, SqlRawResponseSchema } from '../components'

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

export const autocompleteHandler = new Hono().post(
  '/autocomplete',
  describeRoute({
    summary: 'Performs an autocomplete search on a table',
    description:
      '\nThe method expects an object with the following mandatory properties:\n* the name of the table to search\n* the query string to autocomplete\nFor details, see the documentation on [**Autocomplete**](Autocomplete.md)\nAn example: ``` {\n  "table":"table_name",\n  "query":"query_beginning"\n}         ```\nAn example of the method\'s response:\n\n ```\n [\n   {\n     "total": 3,\n     "error": "",\n     "warning": "",\n     "columns": [\n       {\n         "query": {\n           "type": "string"\n         }\n       }\n     ],\n     "data": [\n       {\n         "query": "hello"\n       },\n       {\n         "query": "helio"\n       },\n       {\n         "query": "hell"\n       }\n     ]\n   }\n ] \n ```\n\nFor more detailed information about the autocomplete queries, please refer to the documentation [here](https://manual.manticoresearch.com/Searching/Autocomplete).\n',
    operationId: 'autocomplete',
    tags: ['Search'],
    externalDocs: {
      url: 'https://manual.manticoresearch.com/dev/Searching/Autocomplete?client=JSON',
    },
    responses: {
      '200': {
        description: 'Ok',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(SqlRawResponseSchema)) },
        },
      },
      default: {
        description: 'error',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
        },
      },
    },
  }),
  validator('json', toStandardSchemaV1(AutocompleteRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
