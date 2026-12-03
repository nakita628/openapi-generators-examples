import { Elysia } from 'elysia'
import {
  ConcurrentRunsExceededExceptionSchema,
  EntityNotFoundExceptionSchema,
  HashStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
  StartMLLabelingSetGenerationTaskRunRequestSchema,
  StartMLLabelingSetGenerationTaskRunResponseSchema,
  UriStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueStartmllabelingsetgenerationtaskrunModel } from './model'

export const xAmzTargetAwsglueStartmllabelingsetgenerationtaskrun = new Elysia()
  .model({
    ConcurrentRunsExceededException: ConcurrentRunsExceededExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    HashString: HashStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    StartMLLabelingSetGenerationTaskRunRequest: StartMLLabelingSetGenerationTaskRunRequestSchema,
    StartMLLabelingSetGenerationTaskRunResponse: StartMLLabelingSetGenerationTaskRunResponseSchema,
    UriString: UriStringSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsglueStartmllabelingsetgenerationtaskrunModel.StartMLLabelingSetGenerationTaskRunHeaders,
    body: 'StartMLLabelingSetGenerationTaskRunRequest',
    response: {
      200: 'StartMLLabelingSetGenerationTaskRunResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'OperationTimeoutException',
      483: 'InternalServiceException',
      484: 'ConcurrentRunsExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Starts the active learning workflow for your machine learning transform to improve the transform\'s quality by generating label sets and adding labels.</p> <p>When the <code>StartMLLabelingSetGenerationTaskRun</code> finishes, Glue will have generated a "labeling set" or a set of questions for humans to answer.</p> <p>In the case of the <code>FindMatches</code> transform, these questions are of the form, “What is the correct way to group these rows together into groups composed entirely of matching records?” </p> <p>After the labeling process is finished, you can upload your labels with a call to <code>StartImportLabelsTaskRun</code>. After <code>StartImportLabelsTaskRun</code> finishes, all future runs of the machine learning transform will use the new and improved labels and perform a higher-quality transformation.</p>',
      operationId: 'StartMLLabelingSetGenerationTaskRun',
    },
  })
