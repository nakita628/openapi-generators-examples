import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  VolumeNotFoundSchema,
  RestoreVolumeFromSnapshotResponseSchema,
  RestoreVolumeFromSnapshotRequestSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301RestoreVolumeFromSnapshotHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.RestoreVolumeFromSnapshot',
    describeRoute({
      operationId: 'RestoreVolumeFromSnapshot',
      description:
        'Returns an Amazon FSx for OpenZFS volume to the state saved by the specified snapshot.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestoreVolumeFromSnapshotResponseSchema)),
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
          description: 'InternalServerError',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
            },
          },
        },
        '482': {
          description: 'VolumeNotFound',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VolumeNotFoundSchema)),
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
          'x-amz-target': Schema.Literal('AWSSimbaAPIService_v20180301.RestoreVolumeFromSnapshot'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RestoreVolumeFromSnapshotRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
