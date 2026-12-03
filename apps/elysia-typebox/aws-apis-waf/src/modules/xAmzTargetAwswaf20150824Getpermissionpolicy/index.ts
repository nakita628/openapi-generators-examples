import { Elysia } from 'elysia'
import {
  GetPermissionPolicyRequestSchema,
  GetPermissionPolicyResponseSchema,
  PolicyStringSchema,
  ResourceArnSchema,
  WAFInternalErrorExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20150824GetpermissionpolicyModel } from './model'

export const xAmzTargetAwswaf20150824Getpermissionpolicy = new Elysia()
  .model({
    GetPermissionPolicyRequest: GetPermissionPolicyRequestSchema,
    GetPermissionPolicyResponse: GetPermissionPolicyResponseSchema,
    PolicyString: PolicyStringSchema,
    ResourceArn: ResourceArnSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20150824GetpermissionpolicyModel.GetPermissionPolicyHeaders,
    body: 'GetPermissionPolicyRequest',
    response: {
      200: 'GetPermissionPolicyResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFNonexistentItemException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns the IAM policy attached to the RuleGroup.</p>',
      operationId: 'GetPermissionPolicy',
    },
  })
