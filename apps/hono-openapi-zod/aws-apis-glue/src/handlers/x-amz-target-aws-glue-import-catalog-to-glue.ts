import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSGlue.ImportCatalogToGlue'),
    }),
  ),
  validator('json', ImportCatalogToGlueRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
