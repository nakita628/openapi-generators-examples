import { Elysia } from 'elysia'
import {
  ConcurrentRunsExceededExceptionSchema,
  EntityNotFoundExceptionSchema,
  HashStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  MLTransformNotReadyExceptionSchema,
  OperationTimeoutExceptionSchema,
  StartMLEvaluationTaskRunRequestSchema,
  StartMLEvaluationTaskRunResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueStartmlevaluationtaskrunModel } from './model'

export const xAmzTargetAwsglueStartmlevaluationtaskrun = new Elysia()
  .model({
    ConcurrentRunsExceededException: ConcurrentRunsExceededExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    HashString: HashStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    MLTransformNotReadyException: MLTransformNotReadyExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    StartMLEvaluationTaskRunRequest: StartMLEvaluationTaskRunRequestSchema,
    StartMLEvaluationTaskRunResponse: StartMLEvaluationTaskRunResponseSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.StartMLEvaluationTaskRun', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueStartmlevaluationtaskrunModel.StartMLEvaluationTaskRunHeaders,
    body: 'StartMLEvaluationTaskRunRequest',
    response: {
      200: 'StartMLEvaluationTaskRunResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'OperationTimeoutException',
      483: 'InternalServiceException',
      484: 'ConcurrentRunsExceededException',
      485: 'MLTransformNotReadyException',
    },
    detail: {
      tags: [],
      description:
        '<p>Starts a task to estimate the quality of the transform. </p> <p>When you provide label sets as examples of truth, Glue machine learning uses some of those examples to learn from them. The rest of the labels are used as a test to estimate quality.</p> <p>Returns a unique identifier for the run. You can call <code>GetMLTaskRun</code> to get more information about the stats of the <code>EvaluationTaskRun</code>.</p>',
      operationId: 'StartMLEvaluationTaskRun',
    },
  })
