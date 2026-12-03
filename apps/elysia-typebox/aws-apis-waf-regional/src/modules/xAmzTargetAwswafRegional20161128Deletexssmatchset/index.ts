import { Elysia } from 'elysia'
import {
  ChangeTokenSchema,
  DeleteXssMatchSetRequestSchema,
  DeleteXssMatchSetResponseSchema,
  ResourceIdSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFNonEmptyEntityExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFReferencedItemExceptionSchema,
  WAFStaleDataExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128DeletexssmatchsetModel } from './model'

export const xAmzTargetAwswafRegional20161128Deletexssmatchset = new Elysia()
  .model({
    ChangeToken: ChangeTokenSchema,
    DeleteXssMatchSetRequest: DeleteXssMatchSetRequestSchema,
    DeleteXssMatchSetResponse: DeleteXssMatchSetResponseSchema,
    ResourceId: ResourceIdSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFNonEmptyEntityException: WAFNonEmptyEntityExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
    WAFReferencedItemException: WAFReferencedItemExceptionSchema,
    WAFStaleDataException: WAFStaleDataExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.DeleteXssMatchSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128DeletexssmatchsetModel.DeleteXssMatchSetHeaders,
    body: 'DeleteXssMatchSetRequest',
    response: {
      200: 'DeleteXssMatchSetResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidAccountException',
      482: 'WAFNonexistentItemException',
      483: 'WAFReferencedItemException',
      484: 'WAFStaleDataException',
      485: 'WAFNonEmptyEntityException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Permanently deletes an <a>XssMatchSet</a>. You can\'t delete an <code>XssMatchSet</code> if it\'s still used in any <code>Rules</code> or if it still contains any <a>XssMatchTuple</a> objects.</p> <p>If you just want to remove an <code>XssMatchSet</code> from a <code>Rule</code>, use <a>UpdateRule</a>.</p> <p>To permanently delete an <code>XssMatchSet</code> from AWS WAF, perform the following steps:</p> <ol> <li> <p>Update the <code>XssMatchSet</code> to remove filters, if any. For more information, see <a>UpdateXssMatchSet</a>.</p> </li> <li> <p>Use <a>GetChangeToken</a> to get the change token that you provide in the <code>ChangeToken</code> parameter of a <code>DeleteXssMatchSet</code> request.</p> </li> <li> <p>Submit a <code>DeleteXssMatchSet</code> request.</p> </li> </ol>',
      operationId: 'DeleteXssMatchSet',
    },
  })
