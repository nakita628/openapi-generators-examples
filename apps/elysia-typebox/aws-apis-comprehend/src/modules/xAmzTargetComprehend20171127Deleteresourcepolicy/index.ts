import { Elysia } from 'elysia'
import {
  ComprehendModelArnSchema,
  DeleteResourcePolicyRequestSchema,
  DeleteResourcePolicyResponseSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  PolicyRevisionIdSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127DeleteresourcepolicyModel } from './model'

export const xAmzTargetComprehend20171127Deleteresourcepolicy = new Elysia()
  .model({
    ComprehendModelArn: ComprehendModelArnSchema,
    DeleteResourcePolicyRequest: DeleteResourcePolicyRequestSchema,
    DeleteResourcePolicyResponse: DeleteResourcePolicyResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    PolicyRevisionId: PolicyRevisionIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.DeleteResourcePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComprehend20171127DeleteresourcepolicyModel.DeleteResourcePolicyHeaders,
    body: 'DeleteResourcePolicyRequest',
    response: {
      200: 'DeleteResourcePolicyResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Deletes a resource-based policy that is attached to a custom model.',
      operationId: 'DeleteResourcePolicy',
    },
  })
