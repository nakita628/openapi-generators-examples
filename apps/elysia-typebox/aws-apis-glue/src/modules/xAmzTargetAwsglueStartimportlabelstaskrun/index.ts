import { Elysia } from 'elysia'
import {
  EntityNotFoundExceptionSchema,
  HashStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
  ReplaceBooleanSchema,
  ResourceNumberLimitExceededExceptionSchema,
  StartImportLabelsTaskRunRequestSchema,
  StartImportLabelsTaskRunResponseSchema,
  UriStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueStartimportlabelstaskrunModel } from './model'

export const xAmzTargetAwsglueStartimportlabelstaskrun = new Elysia()
  .model({
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    HashString: HashStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    ReplaceBoolean: ReplaceBooleanSchema,
    ResourceNumberLimitExceededException: ResourceNumberLimitExceededExceptionSchema,
    StartImportLabelsTaskRunRequest: StartImportLabelsTaskRunRequestSchema,
    StartImportLabelsTaskRunResponse: StartImportLabelsTaskRunResponseSchema,
    UriString: UriStringSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.StartImportLabelsTaskRun', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueStartimportlabelstaskrunModel.StartImportLabelsTaskRunHeaders,
    body: 'StartImportLabelsTaskRunRequest',
    response: {
      200: 'StartImportLabelsTaskRunResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'OperationTimeoutException',
      483: 'ResourceNumberLimitExceededException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        "<p>Enables you to provide additional labels (examples of truth) to be used to teach the machine learning transform and improve its quality. This API operation is generally used as part of the active learning workflow that starts with the <code>StartMLLabelingSetGenerationTaskRun</code> call and that ultimately results in improving the quality of your machine learning transform. </p> <p>After the <code>StartMLLabelingSetGenerationTaskRun</code> finishes, Glue machine learning will have generated a series of questions for humans to answer. (Answering these questions is often called 'labeling' in the machine learning workflows). In the case of the <code>FindMatches</code> transform, these questions are of the form, “What is the correct way to group these rows together into groups composed entirely of matching records?” After the labeling process is finished, users upload their answers/labels with a call to <code>StartImportLabelsTaskRun</code>. After <code>StartImportLabelsTaskRun</code> finishes, all future runs of the machine learning transform use the new and improved labels and perform a higher-quality transformation.</p> <p>By default, <code>StartMLLabelingSetGenerationTaskRun</code> continually learns from and combines all labels that you upload unless you set <code>Replace</code> to true. If you set <code>Replace</code> to true, <code>StartImportLabelsTaskRun</code> deletes and forgets all previously uploaded labels and learns only from the exact set that you upload. Replacing labels can be helpful if you realize that you previously uploaded incorrect labels, and you believe that they are having a negative effect on your transform quality.</p> <p>You can check on the status of your task run by calling the <code>GetMLTaskRun</code> operation. </p>",
      operationId: 'StartImportLabelsTaskRun',
    },
  })
