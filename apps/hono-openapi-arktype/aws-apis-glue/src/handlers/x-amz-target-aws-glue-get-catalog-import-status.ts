import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSGlue.GetCatalogImportStatus'",
    }),
  ),
  validator('json', GetCatalogImportStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
