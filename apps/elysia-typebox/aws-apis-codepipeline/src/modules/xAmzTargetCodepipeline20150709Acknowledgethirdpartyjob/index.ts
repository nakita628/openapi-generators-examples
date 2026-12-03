import { Elysia } from 'elysia'
import {
  AcknowledgeThirdPartyJobInputSchema,
  AcknowledgeThirdPartyJobOutputSchema,
  ClientTokenSchema,
  InvalidClientTokenExceptionSchema,
  InvalidNonceExceptionSchema,
  JobNotFoundExceptionSchema,
  JobStatusSchema,
  NonceSchema,
  ThirdPartyJobIdSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709AcknowledgethirdpartyjobModel } from './model'

export const xAmzTargetCodepipeline20150709Acknowledgethirdpartyjob = new Elysia()
  .model({
    AcknowledgeThirdPartyJobInput: AcknowledgeThirdPartyJobInputSchema,
    AcknowledgeThirdPartyJobOutput: AcknowledgeThirdPartyJobOutputSchema,
    ClientToken: ClientTokenSchema,
    InvalidClientTokenException: InvalidClientTokenExceptionSchema,
    InvalidNonceException: InvalidNonceExceptionSchema,
    JobNotFoundException: JobNotFoundExceptionSchema,
    JobStatus: JobStatusSchema,
    Nonce: NonceSchema,
    ThirdPartyJobId: ThirdPartyJobIdSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=CodePipeline_20150709.AcknowledgeThirdPartyJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodepipeline20150709AcknowledgethirdpartyjobModel.AcknowledgeThirdPartyJobHeaders,
      body: 'AcknowledgeThirdPartyJobInput',
      response: {
        200: 'AcknowledgeThirdPartyJobOutput',
        480: 'ValidationException',
        481: 'InvalidNonceException',
        482: 'JobNotFoundException',
        483: 'InvalidClientTokenException',
      },
      detail: {
        tags: [],
        description:
          'Confirms a job worker has received the specified job. Used for partner actions only.',
        operationId: 'AcknowledgeThirdPartyJob',
      },
    },
  )
