import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateOpsMetadataResultSchema)),
          },
        },
      },
      '480': {
        description: 'OpsMetadataAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpsMetadataAlreadyExistsExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'OpsMetadataTooManyUpdatesException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpsMetadataTooManyUpdatesExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'OpsMetadataInvalidArgumentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpsMetadataInvalidArgumentExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'OpsMetadataLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpsMetadataLimitExceededExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AmazonSSM.CreateOpsMetadata'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateOpsMetadataRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
