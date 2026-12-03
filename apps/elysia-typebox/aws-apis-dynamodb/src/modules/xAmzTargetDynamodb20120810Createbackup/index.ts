import { Elysia } from 'elysia'
import {
  BackupArnSchema,
  BackupCreationDateTimeSchema,
  BackupDetailsSchema,
  BackupInUseExceptionSchema,
  BackupNameSchema,
  BackupSizeBytesSchema,
  BackupStatusSchema,
  BackupTypeSchema,
  ContinuousBackupsUnavailableExceptionSchema,
  CreateBackupInputSchema,
  CreateBackupOutputSchema,
  DateSchema,
  InternalServerErrorSchema,
  LimitExceededExceptionSchema,
  TableInUseExceptionSchema,
  TableNameSchema,
  TableNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDynamodb20120810CreatebackupModel } from './model'

export const xAmzTargetDynamodb20120810Createbackup = new Elysia()
  .model({
    BackupArn: BackupArnSchema,
    BackupCreationDateTime: BackupCreationDateTimeSchema,
    BackupDetails: BackupDetailsSchema,
    BackupInUseException: BackupInUseExceptionSchema,
    BackupName: BackupNameSchema,
    BackupSizeBytes: BackupSizeBytesSchema,
    BackupStatus: BackupStatusSchema,
    BackupType: BackupTypeSchema,
    ContinuousBackupsUnavailableException: ContinuousBackupsUnavailableExceptionSchema,
    CreateBackupInput: CreateBackupInputSchema,
    CreateBackupOutput: CreateBackupOutputSchema,
    Date: DateSchema,
    InternalServerError: InternalServerErrorSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    TableInUseException: TableInUseExceptionSchema,
    TableName: TableNameSchema,
    TableNotFoundException: TableNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=DynamoDB_20120810.CreateBackup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDynamodb20120810CreatebackupModel.CreateBackupHeaders,
    body: 'CreateBackupInput',
    response: {
      200: 'CreateBackupOutput',
      480: 'TableNotFoundException',
      481: 'TableInUseException',
      482: 'ContinuousBackupsUnavailableException',
      483: 'BackupInUseException',
      484: 'LimitExceededException',
      485: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a backup for an existing table.</p> <p> Each time you create an on-demand backup, the entire table data is backed up. There is no limit to the number of on-demand backups that can be taken. </p> <p> When you create an on-demand backup, a time marker of the request is cataloged, and the backup is created asynchronously, by applying all changes until the time of the request to the last full table snapshot. Backup requests are processed instantaneously and become available for restore within minutes. </p> <p>You can call <code>CreateBackup</code> at a maximum rate of 50 times per second.</p> <p>All backups in DynamoDB work without consuming any provisioned throughput on the table.</p> <p> If you submit a backup request on 2018-12-14 at 14:25:00, the backup is guaranteed to contain all data committed to the table up to 14:24:00, and data committed after 14:26:00 will not be. The backup might contain data modifications made between 14:24:00 and 14:26:00. On-demand backup does not support causal consistency. </p> <p> Along with data, the following are also included on the backups: </p> <ul> <li> <p>Global secondary indexes (GSIs)</p> </li> <li> <p>Local secondary indexes (LSIs)</p> </li> <li> <p>Streams</p> </li> <li> <p>Provisioned read and write capacity</p> </li> </ul>',
      operationId: 'CreateBackup',
    },
  })
