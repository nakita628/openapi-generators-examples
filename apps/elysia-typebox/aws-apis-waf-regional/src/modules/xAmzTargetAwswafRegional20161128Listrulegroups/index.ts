import { Elysia } from 'elysia'
import {
  ListRuleGroupsRequestSchema,
  ListRuleGroupsResponseSchema,
  NextMarkerSchema,
  PaginationLimitSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  RuleGroupSummariesSchema,
  RuleGroupSummarySchema,
  WAFInternalErrorExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128ListrulegroupsModel } from './model'

export const xAmzTargetAwswafRegional20161128Listrulegroups = new Elysia()
  .model({
    ListRuleGroupsRequest: ListRuleGroupsRequestSchema,
    ListRuleGroupsResponse: ListRuleGroupsResponseSchema,
    NextMarker: NextMarkerSchema,
    PaginationLimit: PaginationLimitSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    RuleGroupSummaries: RuleGroupSummariesSchema,
    RuleGroupSummary: RuleGroupSummarySchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.ListRuleGroups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128ListrulegroupsModel.ListRuleGroupsHeaders,
    body: 'ListRuleGroupsRequest',
    response: { 200: 'ListRuleGroupsResponse', 480: 'WAFInternalErrorException' },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns an array of <a>RuleGroup</a> objects.</p>',
      operationId: 'ListRuleGroups',
    },
  })
