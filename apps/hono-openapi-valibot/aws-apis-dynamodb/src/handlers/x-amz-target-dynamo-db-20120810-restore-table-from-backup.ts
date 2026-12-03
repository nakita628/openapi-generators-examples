import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  TableInUseExceptionSchema,
  BackupInUseExceptionSchema,
  LimitExceededExceptionSchema,
  BackupNotFoundExceptionSchema,
  RestoreTableFromBackupOutputSchema,
  RestoreTableFromBackupInputSchema,
  TableAlreadyExistsExceptionSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810RestoreTableFromBackupHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.RestoreTableFromBackup',
  describeRoute({
    operationId: 'RestoreTableFromBackup',
    description:
      '<p>Creates a new table from an existing backup. Any number of users can execute up to 50 concurrent restores (any type of restore) in a given account. </p> <p>You can call <code>RestoreTableFromBackup</code> at a maximum rate of 10 times per second.</p> <p>You must manually set up the following on the restored table:</p> <ul> <li> <p>Auto scaling policies</p> </li> <li> <p>IAM policies</p> </li> <li> <p>Amazon CloudWatch metrics and alarms</p> </li> <li> <p>Tags</p> </li> <li> <p>Stream settings</p> </li> <li> <p>Time to Live (TTL) settings</p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(RestoreTableFromBackupOutputSchema) } },
      },
      '480': {
        description: 'TableAlreadyExistsException',
        content: { 'application/json': { schema: resolver(TableAlreadyExistsExceptionSchema) } },
      },
      '481': {
        description: 'TableInUseException',
        content: { 'application/json': { schema: resolver(TableInUseExceptionSchema) } },
      },
      '482': {
        description: 'BackupNotFoundException',
        content: { 'application/json': { schema: resolver(BackupNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'BackupInUseException',
        content: { 'application/json': { schema: resolver(BackupInUseExceptionSchema) } },
      },
      '484': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '485': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': v.literal('DynamoDB_20120810.RestoreTableFromBackup'),
    }),
  ),
  validator('json', RestoreTableFromBackupInputSchema),
  (c) => { throw new Error('Not implemented') },
)
