import { Elysia } from 'elysia'
import {
  ARNSchema,
  AccountIdSchema,
  DependencyFailureExceptionSchema,
  DescribeRestoreJobOutputSchema,
  IAMRoleArnSchema,
  InvalidParameterValueExceptionSchema,
  ListRestoreJobsOutputSchema,
  LongSchema,
  MetadataValueSchema,
  MissingParameterValueExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTypeSchema,
  RestoreJobIdSchema,
  RestoreJobStatusSchema,
  RestoreJobsListSchema,
  RestoreJobsListMemberSchema,
  ServiceUnavailableExceptionSchema,
  StartRestoreJobOutputSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { RestoreJobsModel } from './model'

export const restoreJobs = new Elysia()
  .model({
    ARN: ARNSchema,
    AccountId: AccountIdSchema,
    DependencyFailureException: DependencyFailureExceptionSchema,
    DescribeRestoreJobOutput: DescribeRestoreJobOutputSchema,
    IAMRoleArn: IAMRoleArnSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ListRestoreJobsOutput: ListRestoreJobsOutputSchema,
    Long: LongSchema,
    MetadataValue: MetadataValueSchema,
    MissingParameterValueException: MissingParameterValueExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceType: ResourceTypeSchema,
    RestoreJobId: RestoreJobIdSchema,
    RestoreJobStatus: RestoreJobStatusSchema,
    RestoreJobsList: RestoreJobsListSchema,
    RestoreJobsListMember: RestoreJobsListMemberSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    StartRestoreJobOutput: StartRestoreJobOutputSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .get('/restore-jobs/:restoreJobId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RestoreJobsModel.DescribeRestoreJobParams,
    headers: RestoreJobsModel.DescribeRestoreJobHeaders,
    response: {
      200: 'DescribeRestoreJobOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
      484: 'DependencyFailureException',
    },
    detail: {
      tags: [],
      description: 'Returns metadata associated with a restore job that is specified by a job ID.',
      operationId: 'DescribeRestoreJob',
    },
  })
  .get('/restore-jobs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: RestoreJobsModel.ListRestoreJobsQuery,
    headers: RestoreJobsModel.ListRestoreJobsHeaders,
    response: {
      200: 'ListRestoreJobsOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of jobs that Backup initiated to restore a saved resource, including details about the recovery process.',
      operationId: 'ListRestoreJobs',
    },
  })
  .put('/restore-jobs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RestoreJobsModel.StartRestoreJobHeaders,
    body: RestoreJobsModel.StartRestoreJobBody,
    response: {
      200: 'StartRestoreJobOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description: 'Recovers the saved resource identified by an Amazon Resource Name (ARN).',
      operationId: 'StartRestoreJob',
    },
  })
