import { Elysia, t } from 'elysia'
import {
  DeleteAccountPolicyRequestSchema,
  InvalidParameterExceptionSchema,
  OperationAbortedExceptionSchema,
  PolicyNameSchema,
  PolicyTypeSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328DeleteaccountpolicyModel } from './model'

export const xAmzTargetLogs20140328Deleteaccountpolicy = new Elysia()
  .model({
    DeleteAccountPolicyRequest: DeleteAccountPolicyRequestSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OperationAbortedException: OperationAbortedExceptionSchema,
    PolicyName: PolicyNameSchema,
    PolicyType: PolicyTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.DeleteAccountPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328DeleteaccountpolicyModel.DeleteAccountPolicyHeaders,
    body: 'DeleteAccountPolicyRequest',
    response: {
      200: t.Void(),
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ServiceUnavailableException',
      483: 'OperationAbortedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a CloudWatch Logs account policy.</p> <p>To use this operation, you must be signed on with the <code>logs:DeleteDataProtectionPolicy</code> and <code>logs:DeleteAccountPolicy</code> permissions.</p>',
      operationId: 'DeleteAccountPolicy',
    },
  })
