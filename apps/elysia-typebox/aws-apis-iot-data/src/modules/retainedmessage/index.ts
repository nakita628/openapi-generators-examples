import { Elysia } from 'elysia'
import {
  GetRetainedMessageResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ListRetainedMessagesResponseSchema,
  MethodNotAllowedExceptionSchema,
  NextTokenSchema,
  PayloadSchema,
  PayloadSizeSchema,
  QosSchema,
  ResourceNotFoundExceptionSchema,
  RetainedMessageListSchema,
  RetainedMessageSummarySchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  TopicSchema,
  UnauthorizedExceptionSchema,
  UserPropertiesBlobSchema,
} from '../../components/schemas'
import { RetainedmessageModel } from './model'

export const retainedmessage = new Elysia()
  .model({
    GetRetainedMessageResponse: GetRetainedMessageResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListRetainedMessagesResponse: ListRetainedMessagesResponseSchema,
    MethodNotAllowedException: MethodNotAllowedExceptionSchema,
    NextToken: NextTokenSchema,
    Payload: PayloadSchema,
    PayloadSize: PayloadSizeSchema,
    Qos: QosSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RetainedMessageList: RetainedMessageListSchema,
    RetainedMessageSummary: RetainedMessageSummarySchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    Topic: TopicSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UserPropertiesBlob: UserPropertiesBlobSchema,
  })
  .get('/retainedMessage/:topic', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RetainedmessageModel.GetRetainedMessageParams,
    headers: RetainedmessageModel.GetRetainedMessageHeaders,
    response: {
      200: 'GetRetainedMessageResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'ThrottlingException',
      483: 'UnauthorizedException',
      484: 'ServiceUnavailableException',
      485: 'InternalFailureException',
      486: 'MethodNotAllowedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets the details of a single retained message for the specified topic.</p> <p>This action returns the message payload of the retained message, which can incur messaging costs. To list only the topic names of the retained messages, call <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_iotdata_ListRetainedMessages.html">ListRetainedMessages</a>.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiotfleethubfordevicemanagement.html#awsiotfleethubfordevicemanagement-actions-as-permissions">GetRetainedMessage</a> action.</p> <p>For more information about messaging costs, see <a href="http://aws.amazon.com/iot-core/pricing/#Messaging">Amazon Web Services IoT Core pricing - Messaging</a>.</p>',
      operationId: 'GetRetainedMessage',
    },
  })
  .get('/retainedMessage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: RetainedmessageModel.ListRetainedMessagesQuery,
    headers: RetainedmessageModel.ListRetainedMessagesHeaders,
    response: {
      200: 'ListRetainedMessagesResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'UnauthorizedException',
      483: 'ServiceUnavailableException',
      484: 'InternalFailureException',
      485: 'MethodNotAllowedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists summary information about the retained messages stored for the account.</p> <p>This action returns only the topic names of the retained messages. It doesn\'t return any message payloads. Although this action doesn\'t return a message payload, it can still incur messaging costs.</p> <p>To get the message payload of a retained message, call <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_iotdata_GetRetainedMessage.html">GetRetainedMessage</a> with the topic name of the retained message.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiotfleethubfordevicemanagement.html#awsiotfleethubfordevicemanagement-actions-as-permissions">ListRetainedMessages</a> action.</p> <p>For more information about messaging costs, see <a href="http://aws.amazon.com/iot-core/pricing/#Messaging">Amazon Web Services IoT Core pricing - Messaging</a>.</p>',
      operationId: 'ListRetainedMessages',
    },
  })
