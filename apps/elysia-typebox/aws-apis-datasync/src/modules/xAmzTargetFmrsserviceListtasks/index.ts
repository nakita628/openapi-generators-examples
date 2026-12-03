import { Elysia } from 'elysia'
import {
  FilterAttributeValueSchema,
  FilterValuesSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  ListTasksRequestSchema,
  ListTasksResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  OperatorSchema,
  TagValueSchema,
  TaskArnSchema,
  TaskFilterSchema,
  TaskFilterNameSchema,
  TaskFiltersSchema,
  TaskListSchema,
  TaskListEntrySchema,
  TaskStatusSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceListtasksModel } from './model'

export const xAmzTargetFmrsserviceListtasks = new Elysia()
  .model({
    FilterAttributeValue: FilterAttributeValueSchema,
    FilterValues: FilterValuesSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListTasksRequest: ListTasksRequestSchema,
    ListTasksResponse: ListTasksResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    Operator: OperatorSchema,
    TagValue: TagValueSchema,
    TaskArn: TaskArnSchema,
    TaskFilter: TaskFilterSchema,
    TaskFilterName: TaskFilterNameSchema,
    TaskFilters: TaskFiltersSchema,
    TaskList: TaskListSchema,
    TaskListEntry: TaskListEntrySchema,
    TaskStatus: TaskStatusSchema,
  })
  .post('/#X-Amz-Target=FmrsService.ListTasks', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetFmrsserviceListtasksModel.ListTasksQuery,
    headers: XAmzTargetFmrsserviceListtasksModel.ListTasksHeaders,
    body: 'ListTasksRequest',
    response: {
      200: 'ListTasksResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description: 'Returns a list of the DataSync tasks you created.',
      operationId: 'ListTasks',
    },
  })
