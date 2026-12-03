import { Elysia } from 'elysia'
import {
  GetLogRecordRequestSchema,
  GetLogRecordResponseSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  LogRecordSchema,
  LogRecordPointerSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  UnmaskSchema,
  ValueSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328GetlogrecordModel } from './model'

export const xAmzTargetLogs20140328Getlogrecord = new Elysia()
  .model({
    GetLogRecordRequest: GetLogRecordRequestSchema,
    GetLogRecordResponse: GetLogRecordResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    LogRecord: LogRecordSchema,
    LogRecordPointer: LogRecordPointerSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Unmask: UnmaskSchema,
    Value: ValueSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.GetLogRecord', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328GetlogrecordModel.GetLogRecordHeaders,
    body: 'GetLogRecordRequest',
    response: {
      200: 'GetLogRecordResponse',
      480: 'InvalidParameterException',
      481: 'LimitExceededException',
      482: 'ResourceNotFoundException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves all of the fields and values of a single log event. All fields are retrieved, even if the original query that produced the <code>logRecordPointer</code> retrieved only a subset of fields. Fields are returned as field name/field value pairs.</p> <p>The full unparsed log event is returned within <code>@message</code>.</p>',
      operationId: 'GetLogRecord',
    },
  })
