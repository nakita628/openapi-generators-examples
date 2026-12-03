import { Elysia } from 'elysia'
import {
  BackupArnSchema,
  BackupCreationDateTimeSchema,
  BackupNameSchema,
  BackupSizeBytesSchema,
  BackupStatusSchema,
  BackupSummariesSchema,
  BackupSummarySchema,
  BackupTypeSchema,
  BackupTypeFilterSchema,
  BackupsInputLimitSchema,
  DateSchema,
  InternalServerErrorSchema,
  ListBackupsInputSchema,
  ListBackupsOutputSchema,
  TableArnSchema,
  TableIdSchema,
  TableNameSchema,
  TimeRangeLowerBoundSchema,
  TimeRangeUpperBoundSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodb20120810ListbackupsModel } from './model'

export const xAmzTargetDynamodb20120810Listbackups = new Elysia()
  .model({
    BackupArn: BackupArnSchema,
    BackupCreationDateTime: BackupCreationDateTimeSchema,
    BackupName: BackupNameSchema,
    BackupSizeBytes: BackupSizeBytesSchema,
    BackupStatus: BackupStatusSchema,
    BackupSummaries: BackupSummariesSchema,
    BackupSummary: BackupSummarySchema,
    BackupType: BackupTypeSchema,
    BackupTypeFilter: BackupTypeFilterSchema,
    BackupsInputLimit: BackupsInputLimitSchema,
    Date: DateSchema,
    InternalServerError: InternalServerErrorSchema,
    ListBackupsInput: ListBackupsInputSchema,
    ListBackupsOutput: ListBackupsOutputSchema,
    TableArn: TableArnSchema,
    TableId: TableIdSchema,
    TableName: TableNameSchema,
    TimeRangeLowerBound: TimeRangeLowerBoundSchema,
    TimeRangeUpperBound: TimeRangeUpperBoundSchema,
  })
  .post('/#X-Amz-Target=DynamoDB_20120810.ListBackups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDynamodb20120810ListbackupsModel.ListBackupsHeaders,
    body: 'ListBackupsInput',
    response: { 200: 'ListBackupsOutput', 480: 'InternalServerError' },
    detail: {
      tags: [],
      description:
        '<p>List backups associated with an Amazon Web Services account. To list backups for a given table, specify <code>TableName</code>. <code>ListBackups</code> returns a paginated list of results with at most 1 MB worth of items in a page. You can also specify a maximum number of entries to be returned in a page.</p> <p>In the request, start time is inclusive, but end time is exclusive. Note that these boundaries are for the time at which the original backup was requested.</p> <p>You can call <code>ListBackups</code> a maximum of five times per second.</p>',
      operationId: 'ListBackups',
    },
  })
