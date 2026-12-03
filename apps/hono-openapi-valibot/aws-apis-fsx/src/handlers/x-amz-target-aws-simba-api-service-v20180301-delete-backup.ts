import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(DeleteBackupResponseSchema) } },
      },
      '480': {
        description: 'BadRequest',
        content: { 'application/json': { schema: resolver(BadRequestSchema) } },
      },
      '481': {
        description: 'BackupInProgress',
        content: { 'application/json': { schema: resolver(BackupInProgressSchema) } },
      },
      '482': {
        description: 'BackupNotFound',
        content: { 'application/json': { schema: resolver(BackupNotFoundSchema) } },
      },
      '483': {
        description: 'BackupRestoring',
        content: { 'application/json': { schema: resolver(BackupRestoringSchema) } },
      },
      '484': {
        description: 'IncompatibleParameterError',
        content: { 'application/json': { schema: resolver(IncompatibleParameterErrorSchema) } },
      },
      '485': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '486': {
        description: 'BackupBeingCopied',
        content: { 'application/json': { schema: resolver(BackupBeingCopiedSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSSimbaAPIService_v20180301.DeleteBackup'),
    }),
  ),
  validator('json', DeleteBackupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
