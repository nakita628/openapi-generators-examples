import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  OpsMetadataTooManyUpdatesExceptionSchema,
  OpsMetadataInvalidArgumentExceptionSchema,
  OpsMetadataNotFoundExceptionSchema,
  UpdateOpsMetadataResultSchema,
  UpdateOpsMetadataRequestSchema,
  OpsMetadataKeyLimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmUpdateOpsMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateOpsMetadata',
  describeRoute({
    operationId: 'UpdateOpsMetadata',
    description:
      'Amazon Web Services Systems Manager calls this API operation when you edit OpsMetadata in Application Manager.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateOpsMetadataResultSchema) } },
      },
      '480': {
        description: 'OpsMetadataNotFoundException',
        content: { 'application/json': { schema: resolver(OpsMetadataNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'OpsMetadataInvalidArgumentException',
        content: {
          'application/json': { schema: resolver(OpsMetadataInvalidArgumentExceptionSchema) },
        },
      },
      '482': {
        description: 'OpsMetadataKeyLimitExceededException',
        content: {
          'application/json': { schema: resolver(OpsMetadataKeyLimitExceededExceptionSchema) },
        },
      },
      '483': {
        description: 'OpsMetadataTooManyUpdatesException',
        content: {
          'application/json': { schema: resolver(OpsMetadataTooManyUpdatesExceptionSchema) },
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
      'x-amz-target': z.literal('AmazonSSM.UpdateOpsMetadata'),
    }),
  ),
  validator('json', UpdateOpsMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
