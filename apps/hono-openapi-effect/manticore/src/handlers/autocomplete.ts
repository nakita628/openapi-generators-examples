import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AutocompleteRequestSchema, ErrorResponseSchema, SqlRawResponseSchema } from '../components'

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
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(SqlRawResponseSchema)) },
        },
      },
      default: {
        description: 'error',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(AutocompleteRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
