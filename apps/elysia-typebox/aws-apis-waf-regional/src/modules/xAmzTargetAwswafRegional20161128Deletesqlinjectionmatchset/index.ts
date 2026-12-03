import { Elysia } from 'elysia'
import {
  ChangeTokenSchema,
  DeleteSqlInjectionMatchSetRequestSchema,
  DeleteSqlInjectionMatchSetResponseSchema,
  ResourceIdSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFNonEmptyEntityExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFReferencedItemExceptionSchema,
  WAFStaleDataExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128DeletesqlinjectionmatchsetModel } from './model'

export const xAmzTargetAwswafRegional20161128Deletesqlinjectionmatchset = new Elysia()
  .model({
    ChangeToken: ChangeTokenSchema,
    DeleteSqlInjectionMatchSetRequest: DeleteSqlInjectionMatchSetRequestSchema,
    DeleteSqlInjectionMatchSetResponse: DeleteSqlInjectionMatchSetResponseSchema,
    ResourceId: ResourceIdSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFNonEmptyEntityException: WAFNonEmptyEntityExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
    WAFReferencedItemException: WAFReferencedItemExceptionSchema,
    WAFStaleDataException: WAFStaleDataExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSWAF_Regional_20161128.DeleteSqlInjectionMatchSet',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwswafRegional20161128DeletesqlinjectionmatchsetModel.DeleteSqlInjectionMatchSetHeaders,
      body: 'DeleteSqlInjectionMatchSetRequest',
      response: {
        200: 'DeleteSqlInjectionMatchSetResponse',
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
          '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Permanently deletes a <a>SqlInjectionMatchSet</a>. You can\'t delete a <code>SqlInjectionMatchSet</code> if it\'s still used in any <code>Rules</code> or if it still contains any <a>SqlInjectionMatchTuple</a> objects.</p> <p>If you just want to remove a <code>SqlInjectionMatchSet</code> from a <code>Rule</code>, use <a>UpdateRule</a>.</p> <p>To permanently delete a <code>SqlInjectionMatchSet</code> from AWS WAF, perform the following steps:</p> <ol> <li> <p>Update the <code>SqlInjectionMatchSet</code> to remove filters, if any. For more information, see <a>UpdateSqlInjectionMatchSet</a>.</p> </li> <li> <p>Use <a>GetChangeToken</a> to get the change token that you provide in the <code>ChangeToken</code> parameter of a <code>DeleteSqlInjectionMatchSet</code> request.</p> </li> <li> <p>Submit a <code>DeleteSqlInjectionMatchSet</code> request.</p> </li> </ol>',
        operationId: 'DeleteSqlInjectionMatchSet',
      },
    },
  )
