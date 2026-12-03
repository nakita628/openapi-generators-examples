import { Elysia, t } from 'elysia'
import {
  ARNSchema,
  AccountIdSchema,
  BackupJobSchema,
  BackupJobChildJobsInStateSchema,
  BackupJobStateSchema,
  BackupJobsListSchema,
  BackupOptionValueSchema,
  BackupOptionsSchema,
  BackupVaultNameSchema,
  DependencyFailureExceptionSchema,
  DescribeBackupJobOutputSchema,
  IAMRoleArnSchema,
  InvalidParameterValueExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ListBackupJobsOutputSchema,
  LongSchema,
  MissingParameterValueExceptionSchema,
  RecoveryPointCreatorSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTypeSchema,
  ServiceUnavailableExceptionSchema,
  StartBackupJobOutputSchema,
  TagValueSchema,
  BooleanSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { BackupJobsModel } from './model'

export const backupJobs = new Elysia()
  .model({
    ARN: ARNSchema,
    AccountId: AccountIdSchema,
    BackupJob: BackupJobSchema,
    BackupJobChildJobsInState: BackupJobChildJobsInStateSchema,
    BackupJobState: BackupJobStateSchema,
    BackupJobsList: BackupJobsListSchema,
    BackupOptionValue: BackupOptionValueSchema,
    BackupOptions: BackupOptionsSchema,
    BackupVaultName: BackupVaultNameSchema,
    DependencyFailureException: DependencyFailureExceptionSchema,
    DescribeBackupJobOutput: DescribeBackupJobOutputSchema,
    IAMRoleArn: IAMRoleArnSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListBackupJobsOutput: ListBackupJobsOutputSchema,
    Long: LongSchema,
    MissingParameterValueException: MissingParameterValueExceptionSchema,
    RecoveryPointCreator: RecoveryPointCreatorSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceType: ResourceTypeSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    StartBackupJobOutput: StartBackupJobOutputSchema,
    TagValue: TagValueSchema,
    Boolean: BooleanSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .get('/backup-jobs/:backupJobId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BackupJobsModel.DescribeBackupJobParams,
    headers: BackupJobsModel.DescribeBackupJobHeaders,
    response: {
      200: 'DescribeBackupJobOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
      484: 'DependencyFailureException',
    },
    detail: {
      tags: [],
      description: 'Returns backup job details for the specified <code>BackupJobId</code>.',
      operationId: 'DescribeBackupJob',
    },
  })
  .post('/backup-jobs/:backupJobId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BackupJobsModel.StopBackupJobParams,
    headers: BackupJobsModel.StopBackupJobHeaders,
    response: {
      200: t.Void(),
      480: 'MissingParameterValueException',
      481: 'ResourceNotFoundException',
      482: 'InvalidParameterValueException',
      483: 'InvalidRequestException',
      484: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Attempts to cancel a job to create a one-time backup of a resource.</p> <p>This action is not supported for the following services: Amazon FSx for Windows File Server, Amazon FSx for Lustre, FSx for ONTAP , Amazon FSx for OpenZFS, Amazon DocumentDB (with MongoDB compatibility), Amazon RDS, Amazon Aurora, and Amazon Neptune.</p>',
      operationId: 'StopBackupJob',
    },
  })
  .get('/backup-jobs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BackupJobsModel.ListBackupJobsQuery,
    headers: BackupJobsModel.ListBackupJobsHeaders,
    response: {
      200: 'ListBackupJobsOutput',
      480: 'InvalidParameterValueException',
      481: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of existing backup jobs for an authenticated account for the last 30 days. For a longer period of time, consider using these <a href="https://docs.aws.amazon.com/aws-backup/latest/devguide/monitoring.html">monitoring tools</a>.',
      operationId: 'ListBackupJobs',
    },
  })
  .put('/backup-jobs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BackupJobsModel.StartBackupJobHeaders,
    body: BackupJobsModel.StartBackupJobBody,
    response: {
      200: 'StartBackupJobOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'InvalidRequestException',
      484: 'ServiceUnavailableException',
      485: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Starts an on-demand backup job for the specified resource.',
      operationId: 'StartBackupJob',
    },
  })
