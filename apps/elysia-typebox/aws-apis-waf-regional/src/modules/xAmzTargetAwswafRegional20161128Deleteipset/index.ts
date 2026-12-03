import { Elysia } from 'elysia'
import {
  ChangeTokenSchema,
  DeleteIPSetRequestSchema,
  DeleteIPSetResponseSchema,
  ResourceIdSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFNonEmptyEntityExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFReferencedItemExceptionSchema,
  WAFStaleDataExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128DeleteipsetModel } from './model'

export const xAmzTargetAwswafRegional20161128Deleteipset = new Elysia()
  .model({
    ChangeToken: ChangeTokenSchema,
    DeleteIPSetRequest: DeleteIPSetRequestSchema,
    DeleteIPSetResponse: DeleteIPSetResponseSchema,
    ResourceId: ResourceIdSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFNonEmptyEntityException: WAFNonEmptyEntityExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
    WAFReferencedItemException: WAFReferencedItemExceptionSchema,
    WAFStaleDataException: WAFStaleDataExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.DeleteIPSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128DeleteipsetModel.DeleteIPSetHeaders,
    body: 'DeleteIPSetRequest',
    response: {
      200: 'DeleteIPSetResponse',
      480: 'WAFStaleDataException',
      481: 'WAFInternalErrorException',
      482: 'WAFInvalidAccountException',
      483: 'WAFNonexistentItemException',
      484: 'WAFReferencedItemException',
      485: 'WAFNonEmptyEntityException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Permanently deletes an <a>IPSet</a>. You can\'t delete an <code>IPSet</code> if it\'s still used in any <code>Rules</code> or if it still includes any IP addresses.</p> <p>If you just want to remove an <code>IPSet</code> from a <code>Rule</code>, use <a>UpdateRule</a>.</p> <p>To permanently delete an <code>IPSet</code> from AWS WAF, perform the following steps:</p> <ol> <li> <p>Update the <code>IPSet</code> to remove IP address ranges, if any. For more information, see <a>UpdateIPSet</a>.</p> </li> <li> <p>Use <a>GetChangeToken</a> to get the change token that you provide in the <code>ChangeToken</code> parameter of a <code>DeleteIPSet</code> request.</p> </li> <li> <p>Submit a <code>DeleteIPSet</code> request.</p> </li> </ol>',
      operationId: 'DeleteIPSet',
    },
  })
