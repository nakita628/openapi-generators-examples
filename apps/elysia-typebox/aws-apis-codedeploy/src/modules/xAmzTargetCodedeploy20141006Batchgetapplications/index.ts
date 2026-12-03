import { Elysia } from 'elysia'
import {
  ApplicationDoesNotExistExceptionSchema,
  ApplicationIdSchema,
  ApplicationInfoSchema,
  ApplicationNameSchema,
  ApplicationNameRequiredExceptionSchema,
  ApplicationsInfoListSchema,
  ApplicationsListSchema,
  BatchGetApplicationsInputSchema,
  BatchGetApplicationsOutputSchema,
  BatchLimitExceededExceptionSchema,
  BooleanSchema,
  ComputePlatformSchema,
  GitHubAccountTokenNameSchema,
  InvalidApplicationNameExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006BatchgetapplicationsModel } from './model'

export const xAmzTargetCodedeploy20141006Batchgetapplications = new Elysia()
  .model({
    ApplicationDoesNotExistException: ApplicationDoesNotExistExceptionSchema,
    ApplicationId: ApplicationIdSchema,
    ApplicationInfo: ApplicationInfoSchema,
    ApplicationName: ApplicationNameSchema,
    ApplicationNameRequiredException: ApplicationNameRequiredExceptionSchema,
    ApplicationsInfoList: ApplicationsInfoListSchema,
    ApplicationsList: ApplicationsListSchema,
    BatchGetApplicationsInput: BatchGetApplicationsInputSchema,
    BatchGetApplicationsOutput: BatchGetApplicationsOutputSchema,
    BatchLimitExceededException: BatchLimitExceededExceptionSchema,
    Boolean: BooleanSchema,
    ComputePlatform: ComputePlatformSchema,
    GitHubAccountTokenName: GitHubAccountTokenNameSchema,
    InvalidApplicationNameException: InvalidApplicationNameExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=CodeDeploy_20141006.BatchGetApplications', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodedeploy20141006BatchgetapplicationsModel.BatchGetApplicationsHeaders,
    body: 'BatchGetApplicationsInput',
    response: {
      200: 'BatchGetApplicationsOutput',
      480: 'ApplicationNameRequiredException',
      481: 'InvalidApplicationNameException',
      482: 'ApplicationDoesNotExistException',
      483: 'BatchLimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Gets information about one or more applications. The maximum number of applications that can be returned is 100.',
      operationId: 'BatchGetApplications',
    },
  })
