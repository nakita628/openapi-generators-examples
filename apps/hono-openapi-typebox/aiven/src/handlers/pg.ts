import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PGServiceDatabaseMetadataQueryResponseSchema,
  PGServiceMetadataValidateRequestBodySchema,
  PGServiceMetadataValidateResponseSchema,
  PGServiceQueryValidateRequestBodySchema,
  PGServiceQueryValidateResponseSchema,
} from '../components'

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
              schema: resolver(toStandardSchemaV1(PGServiceDatabaseMetadataQueryResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(PGServiceMetadataValidateResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          message: Type.Optional(Type.String()),
                          error_code: Type.Optional(
                            Type.Literal('metadata_validation_failed', {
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
    validator('json', toStandardSchemaV1(PGServiceMetadataValidateRequestBodySchema)),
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
              schema: resolver(toStandardSchemaV1(PGServiceQueryValidateResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Invalid request parameters',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(Type.String()),
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          message: Type.Optional(Type.String()),
                          error_code: Type.Optional(
                            Type.Literal('query_validation_failed', {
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
    validator('json', toStandardSchemaV1(PGServiceQueryValidateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
