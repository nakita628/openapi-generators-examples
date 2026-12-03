import { Elysia } from 'elysia'
import {
  ActionCategorySchema,
  ActionOwnerSchema,
  ActionProviderSchema,
  ActionTypeIdSchema,
  ActionTypeNotFoundExceptionSchema,
  ClientIdSchema,
  JobIdSchema,
  MaxBatchSizeSchema,
  PollForThirdPartyJobsInputSchema,
  PollForThirdPartyJobsOutputSchema,
  ThirdPartyJobSchema,
  ThirdPartyJobListSchema,
  ValidationExceptionSchema,
  VersionSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709PollforthirdpartyjobsModel } from './model'

export const xAmzTargetCodepipeline20150709Pollforthirdpartyjobs = new Elysia()
  .model({
    ActionCategory: ActionCategorySchema,
    ActionOwner: ActionOwnerSchema,
    ActionProvider: ActionProviderSchema,
    ActionTypeId: ActionTypeIdSchema,
    ActionTypeNotFoundException: ActionTypeNotFoundExceptionSchema,
    ClientId: ClientIdSchema,
    JobId: JobIdSchema,
    MaxBatchSize: MaxBatchSizeSchema,
    PollForThirdPartyJobsInput: PollForThirdPartyJobsInputSchema,
    PollForThirdPartyJobsOutput: PollForThirdPartyJobsOutputSchema,
    ThirdPartyJob: ThirdPartyJobSchema,
    ThirdPartyJobList: ThirdPartyJobListSchema,
    ValidationException: ValidationExceptionSchema,
    Version: VersionSchema,
  })
  .post('/#X-Amz-Target=CodePipeline_20150709.PollForThirdPartyJobs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodepipeline20150709PollforthirdpartyjobsModel.PollForThirdPartyJobsHeaders,
    body: 'PollForThirdPartyJobsInput',
    response: {
      200: 'PollForThirdPartyJobsOutput',
      480: 'ActionTypeNotFoundException',
      481: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Determines whether there are any third party jobs for a job worker to act on. Used for partner actions only.</p> <important> <p>When this API is called, CodePipeline returns temporary credentials for the S3 bucket used to store artifacts for the pipeline, if the action requires access to that S3 bucket for input or output artifacts.</p> </important>',
      operationId: 'PollForThirdPartyJobs',
    },
  })
