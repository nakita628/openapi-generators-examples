import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  GlueEncryptionExceptionSchema,
  FederationSourceExceptionSchema,
  FederationSourceRetryableExceptionSchema,
  GetUnfilteredPartitionMetadataResponseSchema,
  GetUnfilteredPartitionMetadataRequestSchema,
  PermissionTypeMismatchExceptionSchema,
} from '../components'

export const xAmzTargetAwsGlueGetUnfilteredPartitionMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetUnfilteredPartitionMetadata',
  describeRoute({
    operationId: 'GetUnfilteredPartitionMetadata',
    description:
      '<p>Retrieves partition metadata from the Data Catalog that contains unfiltered metadata.</p> <p>For IAM authorization, the public IAM action associated with this API is <code>glue:GetPartition</code>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetUnfilteredPartitionMetadataResponseSchema) },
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
      '485': {
        description: 'PermissionTypeMismatchException',
        content: {
          'application/json': { schema: resolver(PermissionTypeMismatchExceptionSchema) },
        },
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
      'x-amz-target': v.literal('AWSGlue.GetUnfilteredPartitionMetadata'),
    }),
  ),
  validator('json', GetUnfilteredPartitionMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
