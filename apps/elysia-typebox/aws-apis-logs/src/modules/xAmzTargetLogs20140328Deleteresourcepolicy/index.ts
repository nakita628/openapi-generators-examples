import { Elysia, t } from 'elysia'
import {
  DeleteResourcePolicyRequestSchema,
  InvalidParameterExceptionSchema,
  PolicyNameSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetLogs20140328DeleteresourcepolicyModel } from './model'

export const xAmzTargetLogs20140328Deleteresourcepolicy = new Elysia()
  .model({
    DeleteResourcePolicyRequest: DeleteResourcePolicyRequestSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    PolicyName: PolicyNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=Logs_20140328.DeleteResourcePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLogs20140328DeleteresourcepolicyModel.DeleteResourcePolicyHeaders,
    body: 'DeleteResourcePolicyRequest',
    response: {
      200: t.Void(),
      480: 'InvalidParameterException',
      481: 'ResourceNotFoundException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a resource policy from this account. This revokes the access of the identities in that policy to put log events to this account.',
      operationId: 'DeleteResourcePolicy',
    },
  })
