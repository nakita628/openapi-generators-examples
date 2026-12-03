import { Elysia } from 'elysia'
import {
  GetPermissionPolicyRequestSchema,
  GetPermissionPolicyResponseSchema,
  PolicyStringSchema,
  ResourceArnSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729GetpermissionpolicyModel } from './model'

export const xAmzTargetAwswaf20190729Getpermissionpolicy = new Elysia()
  .model({
    GetPermissionPolicyRequest: GetPermissionPolicyRequestSchema,
    GetPermissionPolicyResponse: GetPermissionPolicyResponseSchema,
    PolicyString: PolicyStringSchema,
    ResourceArn: ResourceArnSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20190729GetpermissionpolicyModel.GetPermissionPolicyHeaders,
    body: 'GetPermissionPolicyRequest',
    response: {
      200: 'GetPermissionPolicyResponse',
      480: 'WAFNonexistentItemException',
      481: 'WAFInternalErrorException',
      482: 'WAFInvalidParameterException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns the IAM policy that is attached to the specified rule group.</p> <p>You must be the owner of the rule group to perform this operation.</p>',
      operationId: 'GetPermissionPolicy',
    },
  })
