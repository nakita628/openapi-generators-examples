import { Elysia, t } from 'elysia'
import {
  DeleteDataProtectionPolicyRequestSchema,
  InvalidParameterExceptionSchema,
  LogGroupIdentifierSchema,
  OperationAbortedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328DeletedataprotectionpolicyModel } from './model'

export const xAmzTargetLogs20140328Deletedataprotectionpolicy = new Elysia()
  .model({
    DeleteDataProtectionPolicyRequest: DeleteDataProtectionPolicyRequestSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LogGroupIdentifier: LogGroupIdentifierSchema,
    OperationAbortedException: OperationAbortedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetLogs20140328DeletedataprotectionpolicyModel.DeleteDataProtectionPolicyHeaders,
    body: 'DeleteDataProtectionPolicyRequest',
    response: {
      200: t.Void(),
      480: 'InvalidParameterException',
      481: 'OperationAbortedException',
      482: 'ResourceNotFoundException',
      483: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the data protection policy from the specified log group. </p> <p>For more information about data protection policies, see <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutDataProtectionPolicy.html">PutDataProtectionPolicy</a>.</p>',
      operationId: 'DeleteDataProtectionPolicy',
    },
  })
