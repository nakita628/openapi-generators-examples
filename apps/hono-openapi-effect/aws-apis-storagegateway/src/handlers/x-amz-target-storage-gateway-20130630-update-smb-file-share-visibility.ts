import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  UpdateSMBFileShareVisibilityOutputSchema,
  UpdateSMBFileShareVisibilityInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630UpdateSmbFileShareVisibilityHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShareVisibility',
  describeRoute({
    operationId: 'UpdateSMBFileShareVisibility',
    description:
      'Controls whether the shares on an S3 File Gateway are visible in a net view or browse list. The operation is only supported for S3 File Gateways.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateSMBFileShareVisibilityOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidGatewayRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidGatewayRequestExceptionSchema)),
          },
        },
      },
      '481': {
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
        'x-amz-target': Schema.Literal('StorageGateway_20130630.UpdateSMBFileShareVisibility'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateSMBFileShareVisibilityInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
