import { Elysia } from 'elysia'
import {
  ListRegexMatchSetsRequestSchema,
  ListRegexMatchSetsResponseSchema,
  NextMarkerSchema,
  PaginationLimitSchema,
  RegexMatchSetSummariesSchema,
  RegexMatchSetSummarySchema,
  ResourceIdSchema,
  ResourceNameSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20150824ListregexmatchsetsModel } from './model'

export const xAmzTargetAwswaf20150824Listregexmatchsets = new Elysia()
  .model({
    ListRegexMatchSetsRequest: ListRegexMatchSetsRequestSchema,
    ListRegexMatchSetsResponse: ListRegexMatchSetsResponseSchema,
    NextMarker: NextMarkerSchema,
    PaginationLimit: PaginationLimitSchema,
    RegexMatchSetSummaries: RegexMatchSetSummariesSchema,
    RegexMatchSetSummary: RegexMatchSetSummarySchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20150824ListregexmatchsetsModel.ListRegexMatchSetsHeaders,
    body: 'ListRegexMatchSetsRequest',
    response: {
      200: 'ListRegexMatchSetsResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidAccountException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns an array of <a>RegexMatchSetSummary</a> objects.</p>',
      operationId: 'ListRegexMatchSets',
    },
  })
