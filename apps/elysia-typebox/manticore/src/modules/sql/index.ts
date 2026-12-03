import { Elysia } from 'elysia'
import {
  ErrorResponseSchema,
  ResponseErrorSchema,
  ResponseErrorDetailsSchema,
  ResponseErrorTextSchema,
  SqlObjResponseSchema,
  SqlRawResponseSchema,
  SqlResponseSchema,
} from '../../components/schemas'
import { SqlModel } from './model'

export const sql = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    ResponseError: ResponseErrorSchema,
    ResponseErrorDetails: ResponseErrorDetailsSchema,
    ResponseErrorText: ResponseErrorTextSchema,
    SqlObjResponse: SqlObjResponseSchema,
    SqlRawResponse: SqlRawResponseSchema,
    SqlResponse: SqlResponseSchema,
  })
  .post('/sql', ({ query }) => { throw new Error('Not implemented') }, {
    query: SqlModel.sqlQuery,
    response: { 200: 'SqlResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Utils'],
      summary: 'Perform SQL requests',
      description:
        'Run a query in SQL format.\nExpects a query string passed through `body` parameter and optional `raw_response` parameter that defines a format of response.\n`raw_response` can be set to `False` for Select queries only, e.g., `SELECT * FROM mytable`\nThe query string must stay as it is, no URL encoding is needed.\nThe response object depends on the query executed. In select mode the response has same format as `/search` operation.\n',
      operationId: 'sql',
    },
  })
