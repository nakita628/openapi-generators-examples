import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  CreateOpsMetadataResultSchema,
  CreateOpsMetadataRequestSchema,
  OpsMetadataAlreadyExistsExceptionSchema,
  OpsMetadataTooManyUpdatesExceptionSchema,
  OpsMetadataInvalidArgumentExceptionSchema,
  OpsMetadataLimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmCreateOpsMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CreateOpsMetadata',
  describeRoute({
    operationId: 'CreateOpsMetadata',
    description:
      'If you create a new application in Application Manager, Amazon Web Services Systems Manager calls this API operation to specify information about the new application, including the application type.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateOpsMetadataResultSchema) } },
      },
      '480': {
        description: 'OpsMetadataAlreadyExistsException',
        content: {
          'application/json': { schema: resolver(OpsMetadataAlreadyExistsExceptionSchema) },
        },
      },
      '481': {
        description: 'OpsMetadataTooManyUpdatesException',
        content: {
          'application/json': { schema: resolver(OpsMetadataTooManyUpdatesExceptionSchema) },
        },
      },
      '482': {
        description: 'OpsMetadataInvalidArgumentException',
        content: {
          'application/json': { schema: resolver(OpsMetadataInvalidArgumentExceptionSchema) },
        },
      },
      '483': {
        description: 'OpsMetadataLimitExceededException',
        content: {
          'application/json': { schema: resolver(OpsMetadataLimitExceededExceptionSchema) },
        },
      },
      '484': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': z.literal('AmazonSSM.CreateOpsMetadata'),
    }),
  ),
  validator('json', CreateOpsMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
