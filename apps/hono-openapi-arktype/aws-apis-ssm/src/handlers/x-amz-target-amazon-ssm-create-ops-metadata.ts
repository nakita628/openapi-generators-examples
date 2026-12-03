import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.CreateOpsMetadata'",
    }),
  ),
  validator('json', CreateOpsMetadataRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
