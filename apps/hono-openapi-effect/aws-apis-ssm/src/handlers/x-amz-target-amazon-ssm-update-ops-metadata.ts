import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateOpsMetadataResultSchema)),
          },
        },
      },
      '480': {
        description: 'OpsMetadataNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpsMetadataNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'OpsMetadataInvalidArgumentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpsMetadataInvalidArgumentExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'OpsMetadataKeyLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpsMetadataKeyLimitExceededExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'OpsMetadataTooManyUpdatesException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OpsMetadataTooManyUpdatesExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.UpdateOpsMetadata'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateOpsMetadataRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
