import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  PutDataCatalogEncryptionSettingsResponseSchema,
  PutDataCatalogEncryptionSettingsRequestSchema,
} from '../components'

export const xAmzTargetAwsGluePutDataCatalogEncryptionSettingsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.PutDataCatalogEncryptionSettings',
  describeRoute({
    operationId: 'PutDataCatalogEncryptionSettings',
    description:
      'Sets the security configuration for a specified catalog. After the configuration has been set, the specified encryption is applied to every catalog write thereafter.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(PutDataCatalogEncryptionSettingsResponseSchema) },
        },
      },
      '480': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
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
      'x-amz-target': "'AWSGlue.PutDataCatalogEncryptionSettings'",
    }),
  ),
  validator('json', PutDataCatalogEncryptionSettingsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
