import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  IncompatibleParameterErrorSchema,
  VolumeNotFoundSchema,
  MissingVolumeConfigurationSchema,
  UpdateVolumeResponseSchema,
  UpdateVolumeRequestSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301UpdateVolumeHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.UpdateVolume',
  describeRoute({
    operationId: 'UpdateVolume',
    description:
      'Updates the configuration of an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateVolumeResponseSchema)),
          },
        },
      },
      '480': {
        description: 'BadRequest',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(BadRequestSchema)) },
        },
      },
      '481': {
        description: 'IncompatibleParameterError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(IncompatibleParameterErrorSchema)),
          },
        },
      },
      '482': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '483': {
        description: 'MissingVolumeConfiguration',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MissingVolumeConfigurationSchema)),
          },
        },
      },
      '484': {
        description: 'VolumeNotFound',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(VolumeNotFoundSchema)) },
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
        'x-amz-target': Schema.Literal('AWSSimbaAPIService_v20180301.UpdateVolume'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateVolumeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
