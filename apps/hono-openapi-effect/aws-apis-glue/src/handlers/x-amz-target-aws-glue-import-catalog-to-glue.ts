import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  ImportCatalogToGlueResponseSchema,
  ImportCatalogToGlueRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueImportCatalogToGlueHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ImportCatalogToGlue',
  describeRoute({
    operationId: 'ImportCatalogToGlue',
    description: 'Imports an existing Amazon Athena Data Catalog to Glue.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ImportCatalogToGlueResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServiceExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'OperationTimeoutException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationTimeoutExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AWSGlue.ImportCatalogToGlue'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ImportCatalogToGlueRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
