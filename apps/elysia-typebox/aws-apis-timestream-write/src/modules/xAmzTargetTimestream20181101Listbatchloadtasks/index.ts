import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BatchLoadStatusSchema,
  BatchLoadTaskSchema,
  BatchLoadTaskIdSchema,
  BatchLoadTaskListSchema,
  DateSchema,
  InternalServerExceptionSchema,
  InvalidEndpointExceptionSchema,
  ListBatchLoadTasksRequestSchema,
  ListBatchLoadTasksResponseSchema,
  PageLimitSchema,
  ResourceNameSchema,
  StringSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTimestream20181101ListbatchloadtasksModel } from './model'

export const xAmzTargetTimestream20181101Listbatchloadtasks = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BatchLoadStatus: BatchLoadStatusSchema,
    BatchLoadTask: BatchLoadTaskSchema,
    BatchLoadTaskId: BatchLoadTaskIdSchema,
    BatchLoadTaskList: BatchLoadTaskListSchema,
    Date: DateSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidEndpointException: InvalidEndpointExceptionSchema,
    ListBatchLoadTasksRequest: ListBatchLoadTasksRequestSchema,
    ListBatchLoadTasksResponse: ListBatchLoadTasksResponseSchema,
    PageLimit: PageLimitSchema,
    ResourceName: ResourceNameSchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Timestream_20181101.ListBatchLoadTasks', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetTimestream20181101ListbatchloadtasksModel.ListBatchLoadTasksQuery,
    headers: XAmzTargetTimestream20181101ListbatchloadtasksModel.ListBatchLoadTasksHeaders,
    body: 'ListBatchLoadTasksRequest',
    response: {
      200: 'ListBatchLoadTasksResponse',
      480: 'InternalServerException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ValidationException',
      484: 'InvalidEndpointException',
    },
    detail: {
      tags: [],
      description:
        'Provides a list of batch load tasks, along with the name, status, when the task is resumable until, and other details. See <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.list-batch-load-tasks.html">code sample</a> for details.',
      operationId: 'ListBatchLoadTasks',
    },
  })
