import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  BackupInUseExceptionSchema,
  LimitExceededExceptionSchema,
  DeleteBackupOutputSchema,
  DeleteBackupInputSchema,
  BackupNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810DeleteBackupHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DeleteBackup',
  describeRoute({
    operationId: 'DeleteBackup',
    description:
      '<p>Deletes an existing backup of a table.</p> <p>You can call <code>DeleteBackup</code> at a maximum rate of 10 times per second.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteBackupOutputSchema) } },
      },
      '480': {
        description: 'BackupNotFoundException',
        content: { 'application/json': { schema: resolver(BackupNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'BackupInUseException',
        content: { 'application/json': { schema: resolver(BackupInUseExceptionSchema) } },
      },
      '482': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DynamoDB_20120810.DeleteBackup'),
    }),
  ),
  validator('json', DeleteBackupInputSchema),
  (c) => { throw new Error('Not implemented') },
)
