import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': { schema: resolver(PGServiceDatabaseMetadataQueryResponseSchema) },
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
            'application/json': { schema: resolver(PGServiceMetadataValidateResponseSchema) },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  errors: z
                    .array(
                      z.object({
                        message: z.string().exactOptional(),
                        error_code: z
                          .literal('metadata_validation_failed')
                          .meta({
                            description: 'metadata_validation_failed: Metadata validation failed',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', PGServiceMetadataValidateRequestBodySchema),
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
            'application/json': { schema: resolver(PGServiceQueryValidateResponseSchema) },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  errors: z
                    .array(
                      z.object({
                        message: z.string().exactOptional(),
                        error_code: z
                          .literal('query_validation_failed')
                          .meta({ description: 'query_validation_failed: Query validation failed' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', PGServiceQueryValidateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
