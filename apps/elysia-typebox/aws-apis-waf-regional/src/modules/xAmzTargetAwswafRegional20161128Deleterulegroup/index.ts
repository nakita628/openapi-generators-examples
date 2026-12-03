import { Elysia } from 'elysia'
import {
  ChangeTokenSchema,
  DeleteRuleGroupRequestSchema,
  DeleteRuleGroupResponseSchema,
  ResourceIdSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFNonEmptyEntityExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFReferencedItemExceptionSchema,
  WAFStaleDataExceptionSchema,
  WAFTagOperationExceptionSchema,
  WAFTagOperationInternalErrorExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128DeleterulegroupModel } from './model'

export const xAmzTargetAwswafRegional20161128Deleterulegroup = new Elysia()
  .model({
    ChangeToken: ChangeTokenSchema,
    DeleteRuleGroupRequest: DeleteRuleGroupRequestSchema,
    DeleteRuleGroupResponse: DeleteRuleGroupResponseSchema,
    ResourceId: ResourceIdSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFNonEmptyEntityException: WAFNonEmptyEntityExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
    WAFReferencedItemException: WAFReferencedItemExceptionSchema,
    WAFStaleDataException: WAFStaleDataExceptionSchema,
    WAFTagOperationException: WAFTagOperationExceptionSchema,
    WAFTagOperationInternalErrorException: WAFTagOperationInternalErrorExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.DeleteRuleGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128DeleterulegroupModel.DeleteRuleGroupHeaders,
    body: 'DeleteRuleGroupRequest',
    response: {
      200: 'DeleteRuleGroupResponse',
      480: 'WAFStaleDataException',
      481: 'WAFInternalErrorException',
      482: 'WAFNonexistentItemException',
      483: 'WAFReferencedItemException',
      484: 'WAFNonEmptyEntityException',
      485: 'WAFInvalidOperationException',
      486: 'WAFTagOperationException',
      487: 'WAFTagOperationInternalErrorException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Permanently deletes a <a>RuleGroup</a>. You can\'t delete a <code>RuleGroup</code> if it\'s still used in any <code>WebACL</code> objects or if it still includes any rules.</p> <p>If you just want to remove a <code>RuleGroup</code> from a <code>WebACL</code>, use <a>UpdateWebACL</a>.</p> <p>To permanently delete a <code>RuleGroup</code> from AWS WAF, perform the following steps:</p> <ol> <li> <p>Update the <code>RuleGroup</code> to remove rules, if any. For more information, see <a>UpdateRuleGroup</a>.</p> </li> <li> <p>Use <a>GetChangeToken</a> to get the change token that you provide in the <code>ChangeToken</code> parameter of a <code>DeleteRuleGroup</code> request.</p> </li> <li> <p>Submit a <code>DeleteRuleGroup</code> request.</p> </li> </ol>',
      operationId: 'DeleteRuleGroup',
    },
  })
