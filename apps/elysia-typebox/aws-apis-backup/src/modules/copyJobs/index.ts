import { Elysia } from 'elysia'
import {
  ARNSchema,
  AccountIdSchema,
  CopyJobSchema,
  CopyJobChildJobsInStateSchema,
  CopyJobStateSchema,
  CopyJobsListSchema,
  DescribeCopyJobOutputSchema,
  IAMRoleArnSchema,
  InvalidParameterValueExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ListCopyJobsOutputSchema,
  LongSchema,
  MissingParameterValueExceptionSchema,
  RecoveryPointCreatorSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTypeSchema,
  ServiceUnavailableExceptionSchema,
  StartCopyJobOutputSchema,
  BooleanSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { CopyJobsModel } from './model'

export const copyJobs = new Elysia()
  .model({
    ARN: ARNSchema,
    AccountId: AccountIdSchema,
    CopyJob: CopyJobSchema,
    CopyJobChildJobsInState: CopyJobChildJobsInStateSchema,
    CopyJobState: CopyJobStateSchema,
    CopyJobsList: CopyJobsListSchema,
    DescribeCopyJobOutput: DescribeCopyJobOutputSchema,
    IAMRoleArn: IAMRoleArnSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListCopyJobsOutput: ListCopyJobsOutputSchema,
    Long: LongSchema,
    MissingParameterValueException: MissingParameterValueExceptionSchema,
    RecoveryPointCreator: RecoveryPointCreatorSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceType: ResourceTypeSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    StartCopyJobOutput: StartCopyJobOutputSchema,
    Boolean: BooleanSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .get('/copy-jobs/:copyJobId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CopyJobsModel.DescribeCopyJobParams,
    headers: CopyJobsModel.DescribeCopyJobHeaders,
    response: {
      200: 'DescribeCopyJobOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description: 'Returns metadata associated with creating a copy of a resource.',
      operationId: 'DescribeCopyJob',
    },
  })
  .get('/copy-jobs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CopyJobsModel.ListCopyJobsQuery,
    headers: CopyJobsModel.ListCopyJobsHeaders,
    response: {
      200: 'ListCopyJobsOutput',
      480: 'InvalidParameterValueException',
      481: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description: 'Returns metadata about your copy jobs.',
      operationId: 'ListCopyJobs',
    },
  })
  .put('/copy-jobs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CopyJobsModel.StartCopyJobHeaders,
    body: CopyJobsModel.StartCopyJobBody,
    response: {
      200: 'StartCopyJobOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValueException',
      482: 'MissingParameterValueException',
      483: 'ServiceUnavailableException',
      484: 'LimitExceededException',
      485: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Starts a job to create a one-time copy of the specified resource.</p> <p>Does not support continuous backups.</p>',
      operationId: 'StartCopyJob',
    },
  })
