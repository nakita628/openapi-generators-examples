import { Elysia } from 'elysia'
import {
  ListRegexPatternSetsRequestSchema,
  ListRegexPatternSetsResponseSchema,
  NextMarkerSchema,
  PaginationLimitSchema,
  RegexPatternSetSummariesSchema,
  RegexPatternSetSummarySchema,
  ResourceIdSchema,
  ResourceNameSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128ListregexpatternsetsModel } from './model'

export const xAmzTargetAwswafRegional20161128Listregexpatternsets = new Elysia()
  .model({
    ListRegexPatternSetsRequest: ListRegexPatternSetsRequestSchema,
    ListRegexPatternSetsResponse: ListRegexPatternSetsResponseSchema,
    NextMarker: NextMarkerSchema,
    PaginationLimit: PaginationLimitSchema,
    RegexPatternSetSummaries: RegexPatternSetSummariesSchema,
    RegexPatternSetSummary: RegexPatternSetSummarySchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.ListRegexPatternSets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128ListregexpatternsetsModel.ListRegexPatternSetsHeaders,
    body: 'ListRegexPatternSetsRequest',
    response: {
      200: 'ListRegexPatternSetsResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidAccountException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns an array of <a>RegexPatternSetSummary</a> objects.</p>',
      operationId: 'ListRegexPatternSets',
    },
  })
