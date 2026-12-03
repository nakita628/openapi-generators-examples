import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PGServiceDatabaseMetadataQueryResponseSchema,
  PGServiceMetadataValidateRequestBodySchema,
  PGServiceMetadataValidateResponseSchema,
  PGServiceQueryValidateRequestBodySchema,
  PGServiceQueryValidateResponseSchema,
} from '../components'

export const pgHandler = new Hono()
  .get(
    '/pg/database-metadata-query',
    describeRoute({
      summary: 'Get the query used to retrieve schema metadata',
      tags: ['Service:_PostgreSQL'],
      operationId: 'PGServiceDatabaseMetadataQuery',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PGServiceDatabaseMetadataQueryResponseSchema),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pg/query/metadata-validate',
    describeRoute({
      summary: 'Validate schema metadata structure and statistics',
      tags: ['Service:_PostgreSQL'],
      operationId: 'PGServiceMetadataValidate',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PGServiceMetadataValidateResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('metadata_validation_failed').annotate({
                              description: 'metadata_validation_failed: Metadata validation failed',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PGServiceMetadataValidateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pg/query/validate',
    describeRoute({
      summary: 'Validate SQL query syntax',
      tags: ['Service:_PostgreSQL'],
      operationId: 'PGServiceQueryValidate',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PGServiceQueryValidateResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(Schema.String),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          message: Schema.optionalKey(Schema.String),
                          error_code: Schema.optionalKey(
                            Schema.Literal('query_validation_failed').annotate({
                              description: 'query_validation_failed: Query validation failed',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PGServiceQueryValidateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
