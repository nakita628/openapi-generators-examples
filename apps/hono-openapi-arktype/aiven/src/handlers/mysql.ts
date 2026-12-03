import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(MySQLServiceDatabaseMetadataQueryResponseSchema),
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
            'application/json': { schema: resolver(MySQLServiceMetadataValidateResponseSchema) },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'message?': 'string',
                  'errors?': type(
                    type({
                      'message?': 'string',
                      'error_code?': type("'metadata_validation_failed'").describe(
                        'metadata_validation_failed: Metadata validation failed',
                      ),
                    }),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', MySQLServiceMetadataValidateRequestBodySchema),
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
            'application/json': { schema: resolver(MySQLServiceQueryValidateResponseSchema) },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'message?': 'string',
                  'errors?': type(
                    type({
                      'message?': 'string',
                      'error_code?': type("'query_validation_failed'").describe(
                        'query_validation_failed: Query validation failed',
                      ),
                    }),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', MySQLServiceQueryValidateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
