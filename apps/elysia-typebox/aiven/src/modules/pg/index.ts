import { Elysia } from 'elysia'
import {
  PGServiceDatabaseMetadataQueryResponseSchema,
  PGServiceMetadataValidateRequestBodySchema,
  PGServiceMetadataValidateResponseSchema,
  PGServiceQueryValidateRequestBodySchema,
  PGServiceQueryValidateResponseSchema,
} from '../../components/schemas'
import { PgModel } from './model'

export const pg = new Elysia()
  .model({
    PGServiceDatabaseMetadataQueryResponse: PGServiceDatabaseMetadataQueryResponseSchema,
    PGServiceMetadataValidateRequestBody: PGServiceMetadataValidateRequestBodySchema,
    PGServiceMetadataValidateResponse: PGServiceMetadataValidateResponseSchema,
    PGServiceQueryValidateRequestBody: PGServiceQueryValidateRequestBodySchema,
    PGServiceQueryValidateResponse: PGServiceQueryValidateResponseSchema,
  })
  .get('/pg/database-metadata-query', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PGServiceDatabaseMetadataQueryResponse' },
    detail: {
      tags: ['Service:_PostgreSQL'],
      summary: 'Get the query used to retrieve schema metadata',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      operationId: 'PGServiceDatabaseMetadataQuery',
    },
  })
  .post('/pg/query/metadata-validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PGServiceMetadataValidateRequestBody',
    response: {
      200: 'PGServiceMetadataValidateResponse',
      400: PgModel.PGServiceMetadataValidateResponse400,
    },
    detail: {
      tags: ['Service:_PostgreSQL'],
      summary: 'Validate schema metadata structure and statistics',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      operationId: 'PGServiceMetadataValidate',
    },
  })
  .post('/pg/query/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PGServiceQueryValidateRequestBody',
    response: {
      200: 'PGServiceQueryValidateResponse',
      400: PgModel.PGServiceQueryValidateResponse400,
    },
    detail: {
      tags: ['Service:_PostgreSQL'],
      summary: 'Validate SQL query syntax',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      operationId: 'PGServiceQueryValidate',
    },
  })
