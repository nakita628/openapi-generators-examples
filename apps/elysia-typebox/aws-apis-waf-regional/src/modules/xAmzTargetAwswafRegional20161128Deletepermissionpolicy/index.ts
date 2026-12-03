import { Elysia } from 'elysia'
import {
  DeletePermissionPolicyRequestSchema,
  DeletePermissionPolicyResponseSchema,
  ResourceArnSchema,
  WAFInternalErrorExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFStaleDataExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128DeletepermissionpolicyModel } from './model'

export const xAmzTargetAwswafRegional20161128Deletepermissionpolicy = new Elysia()
  .model({
    DeletePermissionPolicyRequest: DeletePermissionPolicyRequestSchema,
    DeletePermissionPolicyResponse: DeletePermissionPolicyResponseSchema,
    ResourceArn: ResourceArnSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
    WAFStaleDataException: WAFStaleDataExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSWAF_Regional_20161128.DeletePermissionPolicy',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwswafRegional20161128DeletepermissionpolicyModel.DeletePermissionPolicyHeaders,
      body: 'DeletePermissionPolicyRequest',
      response: {
        200: 'DeletePermissionPolicyResponse',
        480: 'WAFInternalErrorException',
        481: 'WAFStaleDataException',
        482: 'WAFNonexistentItemException',
      },
      detail: {
        tags: [],
        description:
          '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Permanently deletes an IAM policy from the specified RuleGroup.</p> <p>The user making the request must be the owner of the RuleGroup.</p>',
        operationId: 'DeletePermissionPolicy',
      },
    },
  )
