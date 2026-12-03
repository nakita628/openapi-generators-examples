import { Elysia } from 'elysia'
import {
  ActivatedRuleSchema,
  ActivatedRulesSchema,
  ExcludedRuleSchema,
  ExcludedRulesSchema,
  GetWebACLRequestSchema,
  GetWebACLResponseSchema,
  MetricNameSchema,
  ResourceArnSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  RulePrioritySchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WafActionSchema,
  WafActionTypeSchema,
  WafOverrideActionSchema,
  WafOverrideActionTypeSchema,
  WafRuleTypeSchema,
  WebACLSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128GetwebaclModel } from './model'

export const xAmzTargetAwswafRegional20161128Getwebacl = new Elysia()
  .model({
    ActivatedRule: ActivatedRuleSchema,
    ActivatedRules: ActivatedRulesSchema,
    ExcludedRule: ExcludedRuleSchema,
    ExcludedRules: ExcludedRulesSchema,
    GetWebACLRequest: GetWebACLRequestSchema,
    GetWebACLResponse: GetWebACLResponseSchema,
    MetricName: MetricNameSchema,
    ResourceArn: ResourceArnSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    RulePriority: RulePrioritySchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
    WafAction: WafActionSchema,
    WafActionType: WafActionTypeSchema,
    WafOverrideAction: WafOverrideActionSchema,
    WafOverrideActionType: WafOverrideActionTypeSchema,
    WafRuleType: WafRuleTypeSchema,
    WebACL: WebACLSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.GetWebACL', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128GetwebaclModel.GetWebACLHeaders,
    body: 'GetWebACLRequest',
    response: {
      200: 'GetWebACLResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidAccountException',
      482: 'WAFNonexistentItemException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns the <a>WebACL</a> that is specified by <code>WebACLId</code>.</p>',
      operationId: 'GetWebACL',
    },
  })
