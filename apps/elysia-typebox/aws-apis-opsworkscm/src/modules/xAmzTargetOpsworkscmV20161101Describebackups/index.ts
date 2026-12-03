import { Elysia } from 'elysia'
import {
  BackupSchema,
  BackupIdSchema,
  BackupStatusSchema,
  BackupTypeSchema,
  BackupsSchema,
  DescribeBackupsRequestSchema,
  DescribeBackupsResponseSchema,
  IntegerSchema,
  InvalidNextTokenExceptionSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ServerNameSchema,
  StringSchema,
  StringsSchema,
  TimeWindowDefinitionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworkscmV20161101DescribebackupsModel } from './model'

export const xAmzTargetOpsworkscmV20161101Describebackups = new Elysia()
  .model({
    Backup: BackupSchema,
    BackupId: BackupIdSchema,
    BackupStatus: BackupStatusSchema,
    BackupType: BackupTypeSchema,
    Backups: BackupsSchema,
    DescribeBackupsRequest: DescribeBackupsRequestSchema,
    DescribeBackupsResponse: DescribeBackupsResponseSchema,
    Integer: IntegerSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerName: ServerNameSchema,
    String: StringSchema,
    Strings: StringsSchema,
    TimeWindowDefinition: TimeWindowDefinitionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetOpsworkscmV20161101DescribebackupsModel.DescribeBackupsQuery,
    headers: XAmzTargetOpsworkscmV20161101DescribebackupsModel.DescribeBackupsHeaders,
    body: 'DescribeBackupsRequest',
    response: {
      200: 'DescribeBackupsResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InvalidNextTokenException',
    },
    detail: {
      tags: [],
      description:
        '<p> Describes backups. The results are ordered by time, with newest backups first. If you do not specify a BackupId or ServerName, the command returns all backups. </p> <p> This operation is synchronous. </p> <p> A <code>ResourceNotFoundException</code> is thrown when the backup does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p>',
      operationId: 'DescribeBackups',
    },
  })
