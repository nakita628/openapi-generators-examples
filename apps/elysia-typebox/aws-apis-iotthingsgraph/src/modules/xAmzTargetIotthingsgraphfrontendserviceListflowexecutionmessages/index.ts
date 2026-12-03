import { Elysia } from 'elysia'
import {
  FlowExecutionEventTypeSchema,
  FlowExecutionIdSchema,
  FlowExecutionMessageSchema,
  FlowExecutionMessageIdSchema,
  FlowExecutionMessagePayloadSchema,
  FlowExecutionMessagesSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListFlowExecutionMessagesRequestSchema,
  ListFlowExecutionMessagesResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceListflowexecutionmessagesModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceListflowexecutionmessages = new Elysia()
  .model({
    FlowExecutionEventType: FlowExecutionEventTypeSchema,
    FlowExecutionId: FlowExecutionIdSchema,
    FlowExecutionMessage: FlowExecutionMessageSchema,
    FlowExecutionMessageId: FlowExecutionMessageIdSchema,
    FlowExecutionMessagePayload: FlowExecutionMessagePayloadSchema,
    FlowExecutionMessages: FlowExecutionMessagesSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListFlowExecutionMessagesRequest: ListFlowExecutionMessagesRequestSchema,
    ListFlowExecutionMessagesResponse: ListFlowExecutionMessagesResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetIotthingsgraphfrontendserviceListflowexecutionmessagesModel.ListFlowExecutionMessagesQuery,
      headers:
        XAmzTargetIotthingsgraphfrontendserviceListflowexecutionmessagesModel.ListFlowExecutionMessagesHeaders,
      body: 'ListFlowExecutionMessagesRequest',
      response: {
        200: 'ListFlowExecutionMessagesResponse',
        480: 'InvalidRequestException',
        481: 'ThrottlingException',
        482: 'InternalFailureException',
        483: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'Returns a list of objects that contain information about events in a flow execution.',
        operationId: 'ListFlowExecutionMessages',
      },
    },
  )
