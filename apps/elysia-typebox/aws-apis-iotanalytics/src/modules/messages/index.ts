import { Elysia } from 'elysia'
import {
  BatchPutMessageErrorEntriesSchema,
  BatchPutMessageErrorEntrySchema,
  BatchPutMessageResponseSchema,
  ErrorCodeSchema,
  ErrorMessageSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  MessageSchema,
  MessageIdSchema,
  MessagePayloadSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { MessagesModel } from './model'

export const messages = new Elysia()
  .model({
    BatchPutMessageErrorEntries: BatchPutMessageErrorEntriesSchema,
    BatchPutMessageErrorEntry: BatchPutMessageErrorEntrySchema,
    BatchPutMessageResponse: BatchPutMessageResponseSchema,
    ErrorCode: ErrorCodeSchema,
    ErrorMessage: ErrorMessageSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Message: MessageSchema,
    MessageId: MessageIdSchema,
    MessagePayload: MessagePayloadSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/messages/batch', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MessagesModel.BatchPutMessageHeaders,
    body: MessagesModel.BatchPutMessageBody,
    response: {
      200: 'BatchPutMessageResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'InternalFailureException',
      483: 'ServiceUnavailableException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Sends messages to a channel.',
      operationId: 'BatchPutMessage',
    },
  })
