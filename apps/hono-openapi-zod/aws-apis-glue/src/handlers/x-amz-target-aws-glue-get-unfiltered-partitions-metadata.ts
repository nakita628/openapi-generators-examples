import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  GlueEncryptionExceptionSchema,
  FederationSourceExceptionSchema,
  FederationSourceRetryableExceptionSchema,
  PermissionTypeMismatchExceptionSchema,
  GetUnfilteredPartitionsMetadataResponseSchema,
  GetUnfilteredPartitionsMetadataRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueGetUnfilteredPartitionsMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetUnfilteredPartitionsMetadata',
  describeRoute({
    operationId: 'GetUnfilteredPartitionsMetadata',
    description:
      '<p>Retrieves partition metadata from the Data Catalog that contains unfiltered metadata.</p> <p>For IAM authorization, the public IAM action associated with this API is <code>glue:GetPartitions</code>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetUnfilteredPartitionsMetadataResponseSchema) },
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
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('AWSGlue.GetUnfilteredPartitionsMetadata'),
    }),
  ),
  validator('json', GetUnfilteredPartitionsMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
