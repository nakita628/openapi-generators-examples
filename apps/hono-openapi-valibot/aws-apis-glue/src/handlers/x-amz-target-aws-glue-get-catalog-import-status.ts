import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  GetCatalogImportStatusResponseSchema,
  GetCatalogImportStatusRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueGetCatalogImportStatusHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetCatalogImportStatus',
  describeRoute({
    operationId: 'GetCatalogImportStatus',
    description: 'Retrieves the status of a migration operation.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetCatalogImportStatusResponseSchema) } },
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
      'x-amz-target': v.literal('AWSGlue.GetCatalogImportStatus'),
    }),
  ),
  validator('json', GetCatalogImportStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
