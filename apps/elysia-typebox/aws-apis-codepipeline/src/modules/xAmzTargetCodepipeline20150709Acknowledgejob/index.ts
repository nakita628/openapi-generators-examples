import { Elysia } from 'elysia'
import {
  AcknowledgeJobInputSchema,
  AcknowledgeJobOutputSchema,
  InvalidNonceExceptionSchema,
  JobIdSchema,
  JobNotFoundExceptionSchema,
  JobStatusSchema,
  NonceSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709AcknowledgejobModel } from './model'

export const xAmzTargetCodepipeline20150709Acknowledgejob = new Elysia()
  .model({
    AcknowledgeJobInput: AcknowledgeJobInputSchema,
    AcknowledgeJobOutput: AcknowledgeJobOutputSchema,
    InvalidNonceException: InvalidNonceExceptionSchema,
    JobId: JobIdSchema,
    JobNotFoundException: JobNotFoundExceptionSchema,
    JobStatus: JobStatusSchema,
    Nonce: NonceSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodePipeline_20150709.AcknowledgeJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodepipeline20150709AcknowledgejobModel.AcknowledgeJobHeaders,
    body: 'AcknowledgeJobInput',
    response: {
      200: 'AcknowledgeJobOutput',
      480: 'ValidationException',
      481: 'InvalidNonceException',
      482: 'JobNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Returns information about a specified job and whether that job has been received by the job worker. Used for custom actions only.',
      operationId: 'AcknowledgeJob',
    },
  })
