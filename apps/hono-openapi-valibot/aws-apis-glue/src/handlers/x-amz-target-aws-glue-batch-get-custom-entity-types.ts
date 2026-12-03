import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  BatchGetCustomEntityTypesResponseSchema,
  BatchGetCustomEntityTypesRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueBatchGetCustomEntityTypesHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes',
  describeRoute({
    operationId: 'BatchGetCustomEntityTypes',
    description: 'Retrieves the details for the custom patterns specified by a list of names.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(BatchGetCustomEntityTypesResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '482': {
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
      'x-amz-target': v.literal('AWSGlue.BatchGetCustomEntityTypes'),
    }),
  ),
  validator('json', BatchGetCustomEntityTypesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
