import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.UpdateOpsMetadata'",
    }),
  ),
  validator('json', UpdateOpsMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
