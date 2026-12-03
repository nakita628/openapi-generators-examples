import { Elysia, t } from 'elysia'
import {
  ExecutionIdSchema,
  FailureDetailsSchema,
  FailureTypeSchema,
  InvalidJobStateExceptionSchema,
  JobIdSchema,
  JobNotFoundExceptionSchema,
  MessageSchema,
  PutJobFailureResultInputSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709PutjobfailureresultModel } from './model'

export const xAmzTargetCodepipeline20150709Putjobfailureresult = new Elysia()
  .model({
    ExecutionId: ExecutionIdSchema,
    FailureDetails: FailureDetailsSchema,
    FailureType: FailureTypeSchema,
    InvalidJobStateException: InvalidJobStateExceptionSchema,
    JobId: JobIdSchema,
    JobNotFoundException: JobNotFoundExceptionSchema,
    Message: MessageSchema,
    PutJobFailureResultInput: PutJobFailureResultInputSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodePipeline_20150709.PutJobFailureResult', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodepipeline20150709PutjobfailureresultModel.PutJobFailureResultHeaders,
    body: 'PutJobFailureResultInput',
    response: {
      200: t.Void(),
      480: 'ValidationException',
      481: 'JobNotFoundException',
      482: 'InvalidJobStateException',
    },
    detail: {
      tags: [],
      description:
        'Represents the failure of a job as returned to the pipeline by a job worker. Used for custom actions only.',
      operationId: 'PutJobFailureResult',
    },
  })
