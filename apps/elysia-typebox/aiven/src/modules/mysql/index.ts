import { Elysia } from 'elysia'
import {
  MySQLServiceDatabaseMetadataQueryResponseSchema,
  MySQLServiceMetadataValidateRequestBodySchema,
  MySQLServiceMetadataValidateResponseSchema,
  MySQLServiceQueryValidateRequestBodySchema,
  MySQLServiceQueryValidateResponseSchema,
} from '../../components/schemas'
import { MysqlModel } from './model'

export const mysql = new Elysia()
  .model({
    MySQLServiceDatabaseMetadataQueryResponse: MySQLServiceDatabaseMetadataQueryResponseSchema,
    MySQLServiceMetadataValidateRequestBody: MySQLServiceMetadataValidateRequestBodySchema,
    MySQLServiceMetadataValidateResponse: MySQLServiceMetadataValidateResponseSchema,
    MySQLServiceQueryValidateRequestBody: MySQLServiceQueryValidateRequestBodySchema,
    MySQLServiceQueryValidateResponse: MySQLServiceQueryValidateResponseSchema,
  })
  .get('/mysql/database-metadata-query', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MySQLServiceDatabaseMetadataQueryResponse' },
    detail: {
      tags: ['Service:_MySQL'],
      summary: 'Retrieve metadata query for MySQL database',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      operationId: 'MySQLServiceDatabaseMetadataQuery',
    },
  })
  .post('/mysql/query/metadata-validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MySQLServiceMetadataValidateRequestBody',
    response: {
      200: 'MySQLServiceMetadataValidateResponse',
      400: MysqlModel.MySQLServiceMetadataValidateResponse400,
    },
    detail: {
      tags: ['Service:_MySQL'],
      summary: 'Validate schema metadata structure and statistics',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      operationId: 'MySQLServiceMetadataValidate',
    },
  })
  .post('/mysql/query/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MySQLServiceQueryValidateRequestBody',
    response: {
      200: 'MySQLServiceQueryValidateResponse',
      400: MysqlModel.MySQLServiceQueryValidateResponse400,
    },
    detail: {
      tags: ['Service:_MySQL'],
      summary: 'Validate SQL query syntax',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      operationId: 'MySQLServiceQueryValidate',
    },
  })
