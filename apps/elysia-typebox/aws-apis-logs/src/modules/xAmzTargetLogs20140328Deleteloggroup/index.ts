import { Elysia, t } from 'elysia'
import {
  DeleteLogGroupRequestSchema,
  InvalidParameterExceptionSchema,
  LogGroupNameSchema,
  OperationAbortedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328DeleteloggroupModel } from './model'

export const xAmzTargetLogs20140328Deleteloggroup = new Elysia()
  .model({
    DeleteLogGroupRequest: DeleteLogGroupRequestSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LogGroupName: LogGroupNameSchema,
    OperationAbortedException: OperationAbortedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.DeleteLogGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328DeleteloggroupModel.DeleteLogGroupHeaders,
    body: 'DeleteLogGroupRequest',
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
        'Deletes the specified log group and permanently deletes all the archived log events associated with the log group.',
      operationId: 'DeleteLogGroup',
    },
  })
