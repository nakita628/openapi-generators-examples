import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  ListVolumeInitiatorsOutputSchema,
  ListVolumeInitiatorsInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630ListVolumeInitiatorsHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.ListVolumeInitiators',
  describeRoute({
    operationId: 'ListVolumeInitiators',
    description:
      'Lists iSCSI initiators that are connected to a volume. You can use this operation to determine whether a volume is being used or not. This operation is only supported in the cached volume and stored volume gateway types.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListVolumeInitiatorsOutputSchema)),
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
        'x-amz-target': Schema.Literal('StorageGateway_20130630.ListVolumeInitiators'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListVolumeInitiatorsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
