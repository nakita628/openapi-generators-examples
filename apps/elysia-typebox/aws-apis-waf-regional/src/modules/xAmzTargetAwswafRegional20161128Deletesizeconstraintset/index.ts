import { Elysia } from 'elysia'
import {
  ChangeTokenSchema,
  DeleteSizeConstraintSetRequestSchema,
  DeleteSizeConstraintSetResponseSchema,
  ResourceIdSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFNonEmptyEntityExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFReferencedItemExceptionSchema,
  WAFStaleDataExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128DeletesizeconstraintsetModel } from './model'

export const xAmzTargetAwswafRegional20161128Deletesizeconstraintset = new Elysia()
  .model({
    ChangeToken: ChangeTokenSchema,
    DeleteSizeConstraintSetRequest: DeleteSizeConstraintSetRequestSchema,
    DeleteSizeConstraintSetResponse: DeleteSizeConstraintSetResponseSchema,
    ResourceId: ResourceIdSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFNonEmptyEntityException: WAFNonEmptyEntityExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
    WAFReferencedItemException: WAFReferencedItemExceptionSchema,
    WAFStaleDataException: WAFStaleDataExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSWAF_Regional_20161128.DeleteSizeConstraintSet',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwswafRegional20161128DeletesizeconstraintsetModel.DeleteSizeConstraintSetHeaders,
      body: 'DeleteSizeConstraintSetRequest',
      response: {
        200: 'DeleteSizeConstraintSetResponse',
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
          '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Permanently deletes a <a>SizeConstraintSet</a>. You can\'t delete a <code>SizeConstraintSet</code> if it\'s still used in any <code>Rules</code> or if it still includes any <a>SizeConstraint</a> objects (any filters).</p> <p>If you just want to remove a <code>SizeConstraintSet</code> from a <code>Rule</code>, use <a>UpdateRule</a>.</p> <p>To permanently delete a <code>SizeConstraintSet</code>, perform the following steps:</p> <ol> <li> <p>Update the <code>SizeConstraintSet</code> to remove filters, if any. For more information, see <a>UpdateSizeConstraintSet</a>.</p> </li> <li> <p>Use <a>GetChangeToken</a> to get the change token that you provide in the <code>ChangeToken</code> parameter of a <code>DeleteSizeConstraintSet</code> request.</p> </li> <li> <p>Submit a <code>DeleteSizeConstraintSet</code> request.</p> </li> </ol>',
        operationId: 'DeleteSizeConstraintSet',
      },
    },
  )
