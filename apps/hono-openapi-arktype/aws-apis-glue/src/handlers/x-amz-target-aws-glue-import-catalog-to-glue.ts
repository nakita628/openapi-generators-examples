import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(ImportCatalogToGlueResponseSchema) } },
      },
      '480': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '481': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSGlue.ImportCatalogToGlue'",
    }),
  ),
  validator('json', ImportCatalogToGlueRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
