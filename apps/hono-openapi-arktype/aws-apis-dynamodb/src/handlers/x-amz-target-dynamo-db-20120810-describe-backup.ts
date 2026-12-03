import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  BackupNotFoundExceptionSchema,
  DescribeBackupOutputSchema,
  DescribeBackupInputSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810DescribeBackupHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeBackup',
  describeRoute({
    operationId: 'DescribeBackup',
    description:
      '<p>Describes an existing backup of a table.</p> <p>You can call <code>DescribeBackup</code> at a maximum rate of 10 times per second.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeBackupOutputSchema) } },
      },
      '480': {
        description: 'BackupNotFoundException',
        content: { 'application/json': { schema: resolver(BackupNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.DescribeBackup'",
    }),
  ),
  validator('json', DescribeBackupInputSchema),
  (c) => { throw new Error('Not implemented') },
)
