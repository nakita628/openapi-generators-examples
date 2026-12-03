import { Elysia, t } from 'elysia'
import {
  DeleteSubscriptionFilterRequestSchema,
  FilterNameSchema,
  InvalidParameterExceptionSchema,
  LogGroupNameSchema,
  OperationAbortedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328DeletesubscriptionfilterModel } from './model'

export const xAmzTargetLogs20140328Deletesubscriptionfilter = new Elysia()
  .model({
    DeleteSubscriptionFilterRequest: DeleteSubscriptionFilterRequestSchema,
    FilterName: FilterNameSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LogGroupName: LogGroupNameSchema,
    OperationAbortedException: OperationAbortedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328DeletesubscriptionfilterModel.DeleteSubscriptionFilterHeaders,
    body: 'DeleteSubscriptionFilterRequest',
    response: {
      200: t.Void(),
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'OperationAbortedException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified subscription filter.',
      operationId: 'DeleteSubscriptionFilter',
    },
  })
