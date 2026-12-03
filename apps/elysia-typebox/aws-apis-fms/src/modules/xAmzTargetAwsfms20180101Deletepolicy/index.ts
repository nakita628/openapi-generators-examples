import { Elysia, t } from 'elysia'
import {
  BooleanSchema,
  DeletePolicyRequestSchema,
  InternalErrorExceptionSchema,
  InvalidInputExceptionSchema,
  InvalidOperationExceptionSchema,
  LimitExceededExceptionSchema,
  PolicyIdSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101DeletepolicyModel } from './model'

export const xAmzTargetAwsfms20180101Deletepolicy = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DeletePolicyRequest: DeletePolicyRequestSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    PolicyId: PolicyIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.DeletePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsfms20180101DeletepolicyModel.DeletePolicyHeaders,
    body: 'DeletePolicyRequest',
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InvalidOperationException',
      482: 'InternalErrorException',
      483: 'InvalidInputException',
      484: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Permanently deletes an Firewall Manager policy. ',
      operationId: 'DeletePolicy',
    },
  })
