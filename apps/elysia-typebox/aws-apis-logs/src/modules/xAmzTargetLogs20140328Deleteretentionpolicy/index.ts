import { Elysia, t } from 'elysia'
import {
  DeleteRetentionPolicyRequestSchema,
  InvalidParameterExceptionSchema,
  LogGroupNameSchema,
  OperationAbortedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328DeleteretentionpolicyModel } from './model'

export const xAmzTargetLogs20140328Deleteretentionpolicy = new Elysia()
  .model({
    DeleteRetentionPolicyRequest: DeleteRetentionPolicyRequestSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LogGroupName: LogGroupNameSchema,
    OperationAbortedException: OperationAbortedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328DeleteretentionpolicyModel.DeleteRetentionPolicyHeaders,
    body: 'DeleteRetentionPolicyRequest',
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
        '<p>Deletes the specified retention policy.</p> <p>Log events do not expire if they belong to log groups without a retention policy.</p>',
      operationId: 'DeleteRetentionPolicy',
    },
  })
