import { Elysia } from 'elysia'
import {
  EntityNotFoundExceptionSchema,
  HashStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
  StartExportLabelsTaskRunRequestSchema,
  StartExportLabelsTaskRunResponseSchema,
  UriStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueStartexportlabelstaskrunModel } from './model'

export const xAmzTargetAwsglueStartexportlabelstaskrun = new Elysia()
  .model({
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    HashString: HashStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    StartExportLabelsTaskRunRequest: StartExportLabelsTaskRunRequestSchema,
    StartExportLabelsTaskRunResponse: StartExportLabelsTaskRunResponseSchema,
    UriString: UriStringSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.StartExportLabelsTaskRun', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueStartexportlabelstaskrunModel.StartExportLabelsTaskRunHeaders,
    body: 'StartExportLabelsTaskRunRequest',
    response: {
      200: 'StartExportLabelsTaskRunResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'OperationTimeoutException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Begins an asynchronous task to export all labeled data for a particular transform. This task is the only label-related API call that is not part of the typical active learning workflow. You typically use <code>StartExportLabelsTaskRun</code> when you want to work with all of your existing labels at the same time, such as when you want to remove or change labels that were previously submitted as truth. This API operation accepts the <code>TransformId</code> whose labels you want to export and an Amazon Simple Storage Service (Amazon S3) path to export the labels to. The operation returns a <code>TaskRunId</code>. You can check on the status of your task run by calling the <code>GetMLTaskRun</code> API.',
      operationId: 'StartExportLabelsTaskRun',
    },
  })
