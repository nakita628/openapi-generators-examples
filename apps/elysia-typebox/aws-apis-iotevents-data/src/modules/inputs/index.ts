import { Elysia } from 'elysia'
import {
  BatchPutMessageErrorEntriesSchema,
  BatchPutMessageErrorEntrySchema,
  BatchPutMessageResponseSchema,
  EphemeralInputNameSchema,
  EpochMilliTimestampSchema,
  ErrorCodeSchema,
  ErrorMessageSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  MessageSchema,
  MessageIdSchema,
  PayloadSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampValueSchema,
} from '../../components/schemas'
import { InputsModel } from './model'

export const inputs = new Elysia()
  .model({
    BatchPutMessageErrorEntries: BatchPutMessageErrorEntriesSchema,
    BatchPutMessageErrorEntry: BatchPutMessageErrorEntrySchema,
    BatchPutMessageResponse: BatchPutMessageResponseSchema,
    EphemeralInputName: EphemeralInputNameSchema,
    EpochMilliTimestamp: EpochMilliTimestampSchema,
    ErrorCode: ErrorCodeSchema,
    ErrorMessage: ErrorMessageSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Message: MessageSchema,
    MessageId: MessageIdSchema,
    Payload: PayloadSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    TimestampValue: TimestampValueSchema,
  })
  .post('/inputs/messages', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: InputsModel.BatchPutMessageHeaders,
    body: InputsModel.BatchPutMessageBody,
    response: {
      200: 'BatchPutMessageResponse',
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ServiceUnavailableException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Sends a set of messages to the IoT Events system. Each message payload is transformed into the input you specify (<code>"inputName"</code>) and ingested into any detectors that monitor that input. If multiple messages are sent, the order in which the messages are processed isn\'t guaranteed. To guarantee ordering, you must send messages one at a time and wait for a successful response.',
      operationId: 'BatchPutMessage',
    },
  })
