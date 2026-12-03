import { Elysia } from 'elysia'
import {
  ContinuousBackupsDescriptionSchema,
  ContinuousBackupsStatusSchema,
  DateSchema,
  DescribeContinuousBackupsInputSchema,
  DescribeContinuousBackupsOutputSchema,
  InternalServerErrorSchema,
  PointInTimeRecoveryDescriptionSchema,
  PointInTimeRecoveryStatusSchema,
  TableNameSchema,
  TableNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodb20120810DescribecontinuousbackupsModel } from './model'

export const xAmzTargetDynamodb20120810Describecontinuousbackups = new Elysia()
  .model({
    ContinuousBackupsDescription: ContinuousBackupsDescriptionSchema,
    ContinuousBackupsStatus: ContinuousBackupsStatusSchema,
    Date: DateSchema,
    DescribeContinuousBackupsInput: DescribeContinuousBackupsInputSchema,
    DescribeContinuousBackupsOutput: DescribeContinuousBackupsOutputSchema,
    InternalServerError: InternalServerErrorSchema,
    PointInTimeRecoveryDescription: PointInTimeRecoveryDescriptionSchema,
    PointInTimeRecoveryStatus: PointInTimeRecoveryStatusSchema,
    TableName: TableNameSchema,
    TableNotFoundException: TableNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=DynamoDB_20120810.DescribeContinuousBackups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetDynamodb20120810DescribecontinuousbackupsModel.DescribeContinuousBackupsHeaders,
    body: 'DescribeContinuousBackupsInput',
    response: {
      200: 'DescribeContinuousBackupsOutput',
      480: 'TableNotFoundException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Checks the status of continuous backups and point in time recovery on the specified table. Continuous backups are <code>ENABLED</code> on all tables at table creation. If point in time recovery is enabled, <code>PointInTimeRecoveryStatus</code> will be set to ENABLED.</p> <p> After continuous backups and point in time recovery are enabled, you can restore to any point in time within <code>EarliestRestorableDateTime</code> and <code>LatestRestorableDateTime</code>. </p> <p> <code>LatestRestorableDateTime</code> is typically 5 minutes before the current time. You can restore your table to any point in time during the last 35 days. </p> <p>You can call <code>DescribeContinuousBackups</code> at a maximum rate of 10 times per second.</p>',
      operationId: 'DescribeContinuousBackups',
    },
  })
