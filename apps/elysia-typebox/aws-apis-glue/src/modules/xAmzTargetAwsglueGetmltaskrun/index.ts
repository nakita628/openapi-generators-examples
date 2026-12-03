import { Elysia } from 'elysia'
import {
  EntityNotFoundExceptionSchema,
  ExecutionTimeSchema,
  ExportLabelsTaskRunPropertiesSchema,
  FindMatchesTaskRunPropertiesSchema,
  GenericStringSchema,
  GetMLTaskRunRequestSchema,
  GetMLTaskRunResponseSchema,
  HashStringSchema,
  ImportLabelsTaskRunPropertiesSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  LabelingSetGenerationTaskRunPropertiesSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  ReplaceBooleanSchema,
  TaskRunPropertiesSchema,
  TaskStatusTypeSchema,
  TaskTypeSchema,
  TimestampSchema,
  UriStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetmltaskrunModel } from './model'

export const xAmzTargetAwsglueGetmltaskrun = new Elysia()
  .model({
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    ExecutionTime: ExecutionTimeSchema,
    ExportLabelsTaskRunProperties: ExportLabelsTaskRunPropertiesSchema,
    FindMatchesTaskRunProperties: FindMatchesTaskRunPropertiesSchema,
    GenericString: GenericStringSchema,
    GetMLTaskRunRequest: GetMLTaskRunRequestSchema,
    GetMLTaskRunResponse: GetMLTaskRunResponseSchema,
    HashString: HashStringSchema,
    ImportLabelsTaskRunProperties: ImportLabelsTaskRunPropertiesSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LabelingSetGenerationTaskRunProperties: LabelingSetGenerationTaskRunPropertiesSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    ReplaceBoolean: ReplaceBooleanSchema,
    TaskRunProperties: TaskRunPropertiesSchema,
    TaskStatusType: TaskStatusTypeSchema,
    TaskType: TaskTypeSchema,
    Timestamp: TimestampSchema,
    UriString: UriStringSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetMLTaskRun', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueGetmltaskrunModel.GetMLTaskRunHeaders,
    body: 'GetMLTaskRunRequest',
    response: {
      200: 'GetMLTaskRunResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'OperationTimeoutException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        "Gets details for a specific task run on a machine learning transform. Machine learning task runs are asynchronous tasks that Glue runs on your behalf as part of various machine learning workflows. You can check the stats of any task run by calling <code>GetMLTaskRun</code> with the <code>TaskRunID</code> and its parent transform's <code>TransformID</code>.",
      operationId: 'GetMLTaskRun',
    },
  })
