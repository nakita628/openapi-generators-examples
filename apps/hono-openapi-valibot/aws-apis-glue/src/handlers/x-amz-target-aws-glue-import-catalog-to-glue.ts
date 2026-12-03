import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSGlue.ImportCatalogToGlue'),
    }),
  ),
  validator('json', ImportCatalogToGlueRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
