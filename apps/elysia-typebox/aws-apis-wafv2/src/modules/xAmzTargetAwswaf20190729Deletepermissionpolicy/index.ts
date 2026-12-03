import { Elysia } from 'elysia'
import {
  DeletePermissionPolicyRequestSchema,
  DeletePermissionPolicyResponseSchema,
  ResourceArnSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729DeletepermissionpolicyModel } from './model'

export const xAmzTargetAwswaf20190729Deletepermissionpolicy = new Elysia()
  .model({
    DeletePermissionPolicyRequest: DeletePermissionPolicyRequestSchema,
    DeletePermissionPolicyResponse: DeletePermissionPolicyResponseSchema,
    ResourceArn: ResourceArnSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20190729DeletepermissionpolicyModel.DeletePermissionPolicyHeaders,
    body: 'DeletePermissionPolicyRequest',
    response: {
      200: 'DeletePermissionPolicyResponse',
      480: 'WAFNonexistentItemException',
      481: 'WAFInternalErrorException',
      482: 'WAFInvalidParameterException',
    },
    detail: {
      tags: [],
      description:
        '<p>Permanently deletes an IAM policy from the specified rule group.</p> <p>You must be the owner of the rule group to perform this operation.</p>',
      operationId: 'DeletePermissionPolicy',
    },
  })
