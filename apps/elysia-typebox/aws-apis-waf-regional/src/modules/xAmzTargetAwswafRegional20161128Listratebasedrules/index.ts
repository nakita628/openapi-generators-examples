import { Elysia } from 'elysia'
import {
  ListRateBasedRulesRequestSchema,
  ListRateBasedRulesResponseSchema,
  NextMarkerSchema,
  PaginationLimitSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  RuleSummariesSchema,
  RuleSummarySchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128ListratebasedrulesModel } from './model'

export const xAmzTargetAwswafRegional20161128Listratebasedrules = new Elysia()
  .model({
    ListRateBasedRulesRequest: ListRateBasedRulesRequestSchema,
    ListRateBasedRulesResponse: ListRateBasedRulesResponseSchema,
    NextMarker: NextMarkerSchema,
    PaginationLimit: PaginationLimitSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    RuleSummaries: RuleSummariesSchema,
    RuleSummary: RuleSummarySchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.ListRateBasedRules', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128ListratebasedrulesModel.ListRateBasedRulesHeaders,
    body: 'ListRateBasedRulesRequest',
    response: {
      200: 'ListRateBasedRulesResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidAccountException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns an array of <a>RuleSummary</a> objects.</p>',
      operationId: 'ListRateBasedRules',
    },
  })
