import { Elysia } from 'elysia'
import {
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  ListTaskExecutionsRequestSchema,
  ListTaskExecutionsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  TaskArnSchema,
  TaskExecutionArnSchema,
  TaskExecutionListSchema,
  TaskExecutionListEntrySchema,
  TaskExecutionStatusSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceListtaskexecutionsModel } from './model'

export const xAmzTargetFmrsserviceListtaskexecutions = new Elysia()
  .model({
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListTaskExecutionsRequest: ListTaskExecutionsRequestSchema,
    ListTaskExecutionsResponse: ListTaskExecutionsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    TaskArn: TaskArnSchema,
    TaskExecutionArn: TaskExecutionArnSchema,
    TaskExecutionList: TaskExecutionListSchema,
    TaskExecutionListEntry: TaskExecutionListEntrySchema,
    TaskExecutionStatus: TaskExecutionStatusSchema,
  })
  .post('/#X-Amz-Target=FmrsService.ListTaskExecutions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetFmrsserviceListtaskexecutionsModel.ListTaskExecutionsQuery,
    headers: XAmzTargetFmrsserviceListtaskexecutionsModel.ListTaskExecutionsHeaders,
    body: 'ListTaskExecutionsRequest',
    response: {
      200: 'ListTaskExecutionsResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description: 'Returns a list of executed tasks.',
      operationId: 'ListTaskExecutions',
    },
  })
