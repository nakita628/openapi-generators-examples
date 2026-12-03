import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BadRequestSchema,
  InternalServerErrorSchema,
  BackupNotFoundSchema,
  IncompatibleParameterErrorSchema,
  BackupInProgressSchema,
  DeleteBackupResponseSchema,
  DeleteBackupRequestSchema,
  BackupRestoringSchema,
  BackupBeingCopiedSchema,
} from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301DeleteBackupHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteBackup',
  describeRoute({
    operationId: 'DeleteBackup',
    description:
      "<p>Deletes an Amazon FSx backup. After deletion, the backup no longer exists, and its data is gone.</p> <p>The <code>DeleteBackup</code> call returns instantly. The backup won't show up in later <code>DescribeBackups</code> calls.</p> <important> <p>The data in a deleted backup is also deleted and can't be recovered by any means.</p> </important>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteBackupResponseSchema)),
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
        description: 'BackupInProgress',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BackupInProgressSchema)),
          },
        },
      },
      '482': {
        description: 'BackupNotFound',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(BackupNotFoundSchema)) },
        },
      },
      '483': {
        description: 'BackupRestoring',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BackupRestoringSchema)),
          },
        },
      },
      '484': {
        description: 'IncompatibleParameterError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(IncompatibleParameterErrorSchema)),
          },
        },
      },
      '485': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '486': {
        description: 'BackupBeingCopied',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BackupBeingCopiedSchema)),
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
        'x-amz-target': Schema.Literal('AWSSimbaAPIService_v20180301.DeleteBackup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteBackupRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
