import { Elysia } from 'elysia'
import {
  BooleanObjectSchema,
  ContinuousBackupsDescriptionSchema,
  ContinuousBackupsStatusSchema,
  ContinuousBackupsUnavailableExceptionSchema,
  DateSchema,
  InternalServerErrorSchema,
  PointInTimeRecoveryDescriptionSchema,
  PointInTimeRecoverySpecificationSchema,
  PointInTimeRecoveryStatusSchema,
  TableNameSchema,
  TableNotFoundExceptionSchema,
  UpdateContinuousBackupsInputSchema,
  UpdateContinuousBackupsOutputSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodb20120810UpdatecontinuousbackupsModel } from './model'

export const xAmzTargetDynamodb20120810Updatecontinuousbackups = new Elysia()
  .model({
    BooleanObject: BooleanObjectSchema,
    ContinuousBackupsDescription: ContinuousBackupsDescriptionSchema,
    ContinuousBackupsStatus: ContinuousBackupsStatusSchema,
    ContinuousBackupsUnavailableException: ContinuousBackupsUnavailableExceptionSchema,
    Date: DateSchema,
    InternalServerError: InternalServerErrorSchema,
    PointInTimeRecoveryDescription: PointInTimeRecoveryDescriptionSchema,
    PointInTimeRecoverySpecification: PointInTimeRecoverySpecificationSchema,
    PointInTimeRecoveryStatus: PointInTimeRecoveryStatusSchema,
    TableName: TableNameSchema,
    TableNotFoundException: TableNotFoundExceptionSchema,
    UpdateContinuousBackupsInput: UpdateContinuousBackupsInputSchema,
    UpdateContinuousBackupsOutput: UpdateContinuousBackupsOutputSchema,
  })
  .post('/#X-Amz-Target=DynamoDB_20120810.UpdateContinuousBackups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDynamodb20120810UpdatecontinuousbackupsModel.UpdateContinuousBackupsHeaders,
    body: 'UpdateContinuousBackupsInput',
    response: {
      200: 'UpdateContinuousBackupsOutput',
      480: 'TableNotFoundException',
      481: 'ContinuousBackupsUnavailableException',
      482: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p> <code>UpdateContinuousBackups</code> enables or disables point in time recovery for the specified table. A successful <code>UpdateContinuousBackups</code> call returns the current <code>ContinuousBackupsDescription</code>. Continuous backups are <code>ENABLED</code> on all tables at table creation. If point in time recovery is enabled, <code>PointInTimeRecoveryStatus</code> will be set to ENABLED.</p> <p> Once continuous backups and point in time recovery are enabled, you can restore to any point in time within <code>EarliestRestorableDateTime</code> and <code>LatestRestorableDateTime</code>. </p> <p> <code>LatestRestorableDateTime</code> is typically 5 minutes before the current time. You can restore your table to any point in time during the last 35 days. </p>',
      operationId: 'UpdateContinuousBackups',
    },
  })
