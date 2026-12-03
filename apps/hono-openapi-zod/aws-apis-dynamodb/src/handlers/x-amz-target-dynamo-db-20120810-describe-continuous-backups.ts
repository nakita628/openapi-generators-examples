import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  TableNotFoundExceptionSchema,
  DescribeContinuousBackupsOutputSchema,
  DescribeContinuousBackupsInputSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810DescribeContinuousBackupsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups',
  describeRoute({
    operationId: 'DescribeContinuousBackups',
    description:
      '<p>Checks the status of continuous backups and point in time recovery on the specified table. Continuous backups are <code>ENABLED</code> on all tables at table creation. If point in time recovery is enabled, <code>PointInTimeRecoveryStatus</code> will be set to ENABLED.</p> <p> After continuous backups and point in time recovery are enabled, you can restore to any point in time within <code>EarliestRestorableDateTime</code> and <code>LatestRestorableDateTime</code>. </p> <p> <code>LatestRestorableDateTime</code> is typically 5 minutes before the current time. You can restore your table to any point in time during the last 35 days. </p> <p>You can call <code>DescribeContinuousBackups</code> at a maximum rate of 10 times per second.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeContinuousBackupsOutputSchema) },
        },
      },
      '480': {
        description: 'TableNotFoundException',
        content: { 'application/json': { schema: resolver(TableNotFoundExceptionSchema) } },
      },
      '481': {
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
      'x-amz-target': z.literal('DynamoDB_20120810.DescribeContinuousBackups'),
    }),
  ),
  validator('json', DescribeContinuousBackupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
