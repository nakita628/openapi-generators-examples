import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  TableNotFoundExceptionSchema,
  ContinuousBackupsUnavailableExceptionSchema,
  UpdateContinuousBackupsOutputSchema,
  UpdateContinuousBackupsInputSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810UpdateContinuousBackupsHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups',
  describeRoute({
    operationId: 'UpdateContinuousBackups',
    description:
      '<p> <code>UpdateContinuousBackups</code> enables or disables point in time recovery for the specified table. A successful <code>UpdateContinuousBackups</code> call returns the current <code>ContinuousBackupsDescription</code>. Continuous backups are <code>ENABLED</code> on all tables at table creation. If point in time recovery is enabled, <code>PointInTimeRecoveryStatus</code> will be set to ENABLED.</p> <p> Once continuous backups and point in time recovery are enabled, you can restore to any point in time within <code>EarliestRestorableDateTime</code> and <code>LatestRestorableDateTime</code>. </p> <p> <code>LatestRestorableDateTime</code> is typically 5 minutes before the current time. You can restore your table to any point in time during the last 35 days. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateContinuousBackupsOutputSchema) } },
      },
      '480': {
        description: 'TableNotFoundException',
        content: { 'application/json': { schema: resolver(TableNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ContinuousBackupsUnavailableException',
        content: {
          'application/json': { schema: resolver(ContinuousBackupsUnavailableExceptionSchema) },
        },
      },
      '482': {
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
      'x-amz-target': z.literal('DynamoDB_20120810.UpdateContinuousBackups'),
    }),
  ),
  validator('json', UpdateContinuousBackupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
