import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  MySQLServiceDatabaseMetadataQueryResponseSchema,
  MySQLServiceMetadataValidateRequestBodySchema,
  MySQLServiceMetadataValidateResponseSchema,
  MySQLServiceQueryValidateRequestBodySchema,
  MySQLServiceQueryValidateResponseSchema,
} from '../components'

export const mysqlHandler = new Hono()
  .get(
    '/mysql/database-metadata-query',
    describeRoute({
      summary: 'Retrieve metadata query for MySQL database',
      tags: ['Service:_MySQL'],
      operationId: 'MySQLServiceDatabaseMetadataQuery',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(MySQLServiceDatabaseMetadataQueryResponseSchema),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mysql/query/metadata-validate',
    describeRoute({
      summary: 'Validate schema metadata structure and statistics',
      tags: ['Service:_MySQL'],
      operationId: 'MySQLServiceMetadataValidate',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(MySQLServiceMetadataValidateResponseSchema),
              ),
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
    validator('json', Schema.toStandardSchemaV1(MySQLServiceMetadataValidateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mysql/query/validate',
    describeRoute({
      summary: 'Validate SQL query syntax',
      tags: ['Service:_MySQL'],
      operationId: 'MySQLServiceQueryValidate',
      description:
        "<p><blockquote>This endpoint <b>may be changed or removed at any time</b>. Don't use it in production environments.</blockquote><p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MySQLServiceQueryValidateResponseSchema)),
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
    validator('json', Schema.toStandardSchemaV1(MySQLServiceQueryValidateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
