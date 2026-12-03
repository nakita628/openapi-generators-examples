import { Elysia, t } from 'elysia'
import {
  DeleteMetricFilterRequestSchema,
  FilterNameSchema,
  InvalidParameterExceptionSchema,
  LogGroupNameSchema,
  OperationAbortedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328DeletemetricfilterModel } from './model'

export const xAmzTargetLogs20140328Deletemetricfilter = new Elysia()
  .model({
    DeleteMetricFilterRequest: DeleteMetricFilterRequestSchema,
    FilterName: FilterNameSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LogGroupName: LogGroupNameSchema,
    OperationAbortedException: OperationAbortedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.DeleteMetricFilter', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328DeletemetricfilterModel.DeleteMetricFilterHeaders,
    body: 'DeleteMetricFilterRequest',
    response: {
      200: t.Void(),
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'OperationAbortedException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified metric filter.',
      operationId: 'DeleteMetricFilter',
    },
  })
