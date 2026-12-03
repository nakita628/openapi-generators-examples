import { Elysia } from 'elysia'
import {
  PolicyStringSchema,
  PutPermissionPolicyRequestSchema,
  PutPermissionPolicyResponseSchema,
  ResourceArnSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFInvalidPermissionPolicyExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729PutpermissionpolicyModel } from './model'

export const xAmzTargetAwswaf20190729Putpermissionpolicy = new Elysia()
  .model({
    PolicyString: PolicyStringSchema,
    PutPermissionPolicyRequest: PutPermissionPolicyRequestSchema,
    PutPermissionPolicyResponse: PutPermissionPolicyResponseSchema,
    ResourceArn: ResourceArnSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFInvalidPermissionPolicyException: WAFInvalidPermissionPolicyExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20190729PutpermissionpolicyModel.PutPermissionPolicyHeaders,
    body: 'PutPermissionPolicyRequest',
    response: {
      200: 'PutPermissionPolicyResponse',
      480: 'WAFNonexistentItemException',
      481: 'WAFInternalErrorException',
      482: 'WAFInvalidParameterException',
      483: 'WAFInvalidPermissionPolicyException',
    },
    detail: {
      tags: [],
      description:
        '<p>Attaches an IAM policy to the specified resource. Use this to share a rule group across accounts.</p> <p>You must be the owner of the rule group to perform this operation.</p> <p>This action is subject to the following restrictions:</p> <ul> <li> <p>You can attach only one policy with each <code>PutPermissionPolicy</code> request.</p> </li> <li> <p>The ARN in the request must be a valid WAF <a>RuleGroup</a> ARN and the rule group must exist in the same Region.</p> </li> <li> <p>The user making the request must be the owner of the rule group.</p> </li> </ul>',
      operationId: 'PutPermissionPolicy',
    },
  })
