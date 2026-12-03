import { Elysia } from 'elysia'
import {
  GetPermissionPolicyRequestSchema,
  GetPermissionPolicyResponseSchema,
  PolicyStringSchema,
  ResourceArnSchema,
  WAFInternalErrorExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128GetpermissionpolicyModel } from './model'

export const xAmzTargetAwswafRegional20161128Getpermissionpolicy = new Elysia()
  .model({
    GetPermissionPolicyRequest: GetPermissionPolicyRequestSchema,
    GetPermissionPolicyResponse: GetPermissionPolicyResponseSchema,
    PolicyString: PolicyStringSchema,
    ResourceArn: ResourceArnSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.GetPermissionPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128GetpermissionpolicyModel.GetPermissionPolicyHeaders,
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
