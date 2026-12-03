import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  BatchGetDataQualityResultResponseSchema,
  BatchGetDataQualityResultRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueBatchGetDataQualityResultHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchGetDataQualityResult',
  describeRoute({
    operationId: 'BatchGetDataQualityResult',
    description: 'Retrieves a list of data quality results for the specified result IDs.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(BatchGetDataQualityResultResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSGlue.BatchGetDataQualityResult'),
    }),
  ),
  validator('json', BatchGetDataQualityResultRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
