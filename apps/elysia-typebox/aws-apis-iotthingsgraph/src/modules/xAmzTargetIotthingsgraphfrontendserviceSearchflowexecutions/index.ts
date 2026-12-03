import { Elysia } from 'elysia'
import {
  FlowExecutionIdSchema,
  FlowExecutionStatusSchema,
  FlowExecutionSummariesSchema,
  FlowExecutionSummarySchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  SearchFlowExecutionsRequestSchema,
  SearchFlowExecutionsResponseSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UrnSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceSearchflowexecutionsModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceSearchflowexecutions = new Elysia()
  .model({
    FlowExecutionId: FlowExecutionIdSchema,
    FlowExecutionStatus: FlowExecutionStatusSchema,
    FlowExecutionSummaries: FlowExecutionSummariesSchema,
    FlowExecutionSummary: FlowExecutionSummarySchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SearchFlowExecutionsRequest: SearchFlowExecutionsRequestSchema,
    SearchFlowExecutionsResponse: SearchFlowExecutionsResponseSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    Urn: UrnSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetIotthingsgraphfrontendserviceSearchflowexecutionsModel.SearchFlowExecutionsQuery,
      headers:
        XAmzTargetIotthingsgraphfrontendserviceSearchflowexecutionsModel.SearchFlowExecutionsHeaders,
      body: 'SearchFlowExecutionsRequest',
      response: {
        200: 'SearchFlowExecutionsResponse',
        480: 'InvalidRequestException',
        481: 'ThrottlingException',
        482: 'InternalFailureException',
        483: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description: 'Searches for AWS IoT Things Graph workflow execution instances.',
        operationId: 'SearchFlowExecutions',
      },
    },
  )
