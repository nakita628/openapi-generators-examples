import { Elysia } from 'elysia'
import {
  ListSubscribedRuleGroupsRequestSchema,
  ListSubscribedRuleGroupsResponseSchema,
  MetricNameSchema,
  NextMarkerSchema,
  PaginationLimitSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  SubscribedRuleGroupSummariesSchema,
  SubscribedRuleGroupSummarySchema,
  WAFInternalErrorExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128ListsubscribedrulegroupsModel } from './model'

export const xAmzTargetAwswafRegional20161128Listsubscribedrulegroups = new Elysia()
  .model({
    ListSubscribedRuleGroupsRequest: ListSubscribedRuleGroupsRequestSchema,
    ListSubscribedRuleGroupsResponse: ListSubscribedRuleGroupsResponseSchema,
    MetricName: MetricNameSchema,
    NextMarker: NextMarkerSchema,
    PaginationLimit: PaginationLimitSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    SubscribedRuleGroupSummaries: SubscribedRuleGroupSummariesSchema,
    SubscribedRuleGroupSummary: SubscribedRuleGroupSummarySchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSWAF_Regional_20161128.ListSubscribedRuleGroups',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwswafRegional20161128ListsubscribedrulegroupsModel.ListSubscribedRuleGroupsHeaders,
      body: 'ListSubscribedRuleGroupsRequest',
      response: {
        200: 'ListSubscribedRuleGroupsResponse',
        480: 'WAFNonexistentItemException',
        481: 'WAFInternalErrorException',
      },
      detail: {
        tags: [],
        description:
          '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns an array of <a>RuleGroup</a> objects that you are subscribed to.</p>',
        operationId: 'ListSubscribedRuleGroups',
      },
    },
  )
