import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  GlueEncryptionExceptionSchema,
  BatchGetPartitionResponseSchema,
  BatchGetPartitionRequestSchema,
  InvalidStateExceptionSchema,
  FederationSourceExceptionSchema,
  FederationSourceRetryableExceptionSchema,
} from '../components'

export const xAmzTargetAwsGlueBatchGetPartitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchGetPartition',
  describeRoute({
    operationId: 'BatchGetPartition',
    description: 'Retrieves partitions in a batch request.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchGetPartitionResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '483': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '484': {
        description: 'GlueEncryptionException',
        content: { 'application/json': { schema: resolver(GlueEncryptionExceptionSchema) } },
      },
      '485': {
        description: 'InvalidStateException',
        content: { 'application/json': { schema: resolver(InvalidStateExceptionSchema) } },
      },
      '486': {
        description: 'FederationSourceException',
        content: { 'application/json': { schema: resolver(FederationSourceExceptionSchema) } },
      },
      '487': {
        description: 'FederationSourceRetryableException',
        content: {
          'application/json': { schema: resolver(FederationSourceRetryableExceptionSchema) },
        },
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
      'x-amz-target': v.literal('AWSGlue.BatchGetPartition'),
    }),
  ),
  validator('json', BatchGetPartitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
