import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BadRequestSchema,
  FileSystemNotFoundSchema,
  InternalServerErrorSchema,
  ServiceLimitExceededSchema,
  IncompatibleParameterErrorSchema,
  ReleaseFileSystemNfsV3LocksResponseSchema,
  ReleaseFileSystemNfsV3LocksRequestSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301ReleaseFileSystemNfsV3LocksHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSSimbaAPIService_v20180301.ReleaseFileSystemNfsV3Locks',
    describeRoute({
      operationId: 'ReleaseFileSystemNfsV3Locks',
      description: 'Releases the file system lock from an Amazon FSx for OpenZFS file system.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ReleaseFileSystemNfsV3LocksResponseSchema),
              ),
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
          description: 'FileSystemNotFound',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileSystemNotFoundSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceLimitExceeded',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceLimitExceededSchema)),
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
          'x-amz-target': Schema.Literal(
            'AWSSimbaAPIService_v20180301.ReleaseFileSystemNfsV3Locks',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ReleaseFileSystemNfsV3LocksRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
