import { Elysia } from 'elysia'
import {
  ChangeTokenSchema,
  DeleteRegexPatternSetRequestSchema,
  DeleteRegexPatternSetResponseSchema,
  ResourceIdSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFNonEmptyEntityExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFReferencedItemExceptionSchema,
  WAFStaleDataExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128DeleteregexpatternsetModel } from './model'

export const xAmzTargetAwswafRegional20161128Deleteregexpatternset = new Elysia()
  .model({
    ChangeToken: ChangeTokenSchema,
    DeleteRegexPatternSetRequest: DeleteRegexPatternSetRequestSchema,
    DeleteRegexPatternSetResponse: DeleteRegexPatternSetResponseSchema,
    ResourceId: ResourceIdSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFNonEmptyEntityException: WAFNonEmptyEntityExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
    WAFReferencedItemException: WAFReferencedItemExceptionSchema,
    WAFStaleDataException: WAFStaleDataExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSWAF_Regional_20161128.DeleteRegexPatternSet',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwswafRegional20161128DeleteregexpatternsetModel.DeleteRegexPatternSetHeaders,
      body: 'DeleteRegexPatternSetRequest',
      response: {
        200: 'DeleteRegexPatternSetResponse',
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
          '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Permanently deletes a <a>RegexPatternSet</a>. You can\'t delete a <code>RegexPatternSet</code> if it\'s still used in any <code>RegexMatchSet</code> or if the <code>RegexPatternSet</code> is not empty. </p>',
        operationId: 'DeleteRegexPatternSet',
      },
    },
  )
