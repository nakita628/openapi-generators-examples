import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  GlueEncryptionExceptionSchema,
  DeleteColumnStatisticsForTableResponseSchema,
  DeleteColumnStatisticsForTableRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueDeleteColumnStatisticsForTableHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable',
  describeRoute({
    operationId: 'DeleteColumnStatisticsForTable',
    description:
      '<p>Retrieves table statistics of columns.</p> <p>The Identity and Access Management (IAM) permission required for this operation is <code>DeleteTable</code>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteColumnStatisticsForTableResponseSchema) },
        },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '483': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '484': {
        description: 'GlueEncryptionException',
        content: { 'application/json': { schema: resolver(GlueEncryptionExceptionSchema) } },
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
      'x-amz-target': "'AWSGlue.DeleteColumnStatisticsForTable'",
    }),
  ),
  validator('json', DeleteColumnStatisticsForTableRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
