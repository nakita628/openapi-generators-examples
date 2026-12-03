import { Elysia, t } from 'elysia'
import {
  DeleteLogStreamRequestSchema,
  InvalidParameterExceptionSchema,
  LogGroupNameSchema,
  LogStreamNameSchema,
  OperationAbortedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328DeletelogstreamModel } from './model'

export const xAmzTargetLogs20140328Deletelogstream = new Elysia()
  .model({
    DeleteLogStreamRequest: DeleteLogStreamRequestSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LogGroupName: LogGroupNameSchema,
    LogStreamName: LogStreamNameSchema,
    OperationAbortedException: OperationAbortedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.DeleteLogStream', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328DeletelogstreamModel.DeleteLogStreamHeaders,
    body: 'DeleteLogStreamRequest',
    response: {
      200: t.Void(),
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'OperationAbortedException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the specified log stream and permanently deletes all the archived log events associated with the log stream.',
      operationId: 'DeleteLogStream',
    },
  })
