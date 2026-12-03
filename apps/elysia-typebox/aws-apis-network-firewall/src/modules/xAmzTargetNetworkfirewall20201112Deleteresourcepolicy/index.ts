import { Elysia } from 'elysia'
import {
  DeleteResourcePolicyRequestSchema,
  DeleteResourcePolicyResponseSchema,
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  InvalidResourcePolicyExceptionSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetNetworkfirewall20201112DeleteresourcepolicyModel } from './model'

export const xAmzTargetNetworkfirewall20201112Deleteresourcepolicy = new Elysia()
  .model({
    DeleteResourcePolicyRequest: DeleteResourcePolicyRequestSchema,
    DeleteResourcePolicyResponse: DeleteResourcePolicyResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    InvalidResourcePolicyException: InvalidResourcePolicyExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetNetworkfirewall20201112DeleteresourcepolicyModel.DeleteResourcePolicyHeaders,
    body: 'DeleteResourcePolicyRequest',
    response: {
      200: 'DeleteResourcePolicyResponse',
      480: 'InvalidRequestException',
      481: 'InternalServerError',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InvalidResourcePolicyException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a resource policy that you created in a <a>PutResourcePolicy</a> request. ',
      operationId: 'DeleteResourcePolicy',
    },
  })
