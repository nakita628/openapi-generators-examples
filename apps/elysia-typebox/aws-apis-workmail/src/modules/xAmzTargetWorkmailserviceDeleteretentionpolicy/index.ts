import { Elysia } from 'elysia'
import {
  DeleteRetentionPolicyRequestSchema,
  DeleteRetentionPolicyResponseSchema,
  InvalidParameterExceptionSchema,
  OrganizationIdSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ShortStringSchema,
} from '../../components/schemas'
import { XAmzTargetWorkmailserviceDeleteretentionpolicyModel } from './model'

export const xAmzTargetWorkmailserviceDeleteretentionpolicy = new Elysia()
  .model({
    DeleteRetentionPolicyRequest: DeleteRetentionPolicyRequestSchema,
    DeleteRetentionPolicyResponse: DeleteRetentionPolicyResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OrganizationId: OrganizationIdSchema,
    OrganizationNotFoundException: OrganizationNotFoundExceptionSchema,
    OrganizationStateException: OrganizationStateExceptionSchema,
    ShortString: ShortStringSchema,
  })
  .post('/#X-Amz-Target=WorkMailService.DeleteRetentionPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkmailserviceDeleteretentionpolicyModel.DeleteRetentionPolicyHeaders,
    body: 'DeleteRetentionPolicyRequest',
    response: {
      200: 'DeleteRetentionPolicyResponse',
      480: 'InvalidParameterException',
      481: 'OrganizationNotFoundException',
      482: 'OrganizationStateException',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified retention policy from the specified organization.',
      operationId: 'DeleteRetentionPolicy',
    },
  })
