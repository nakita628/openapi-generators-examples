import { Elysia } from 'elysia'
import {
  ActivatedRuleSchema,
  ActivatedRulesSchema,
  ExcludedRuleSchema,
  ExcludedRulesSchema,
  ListActivatedRulesInRuleGroupRequestSchema,
  ListActivatedRulesInRuleGroupResponseSchema,
  NextMarkerSchema,
  PaginationLimitSchema,
  ResourceIdSchema,
  RulePrioritySchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WafActionSchema,
  WafActionTypeSchema,
  WafOverrideActionSchema,
  WafOverrideActionTypeSchema,
  WafRuleTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128ListactivatedrulesinrulegroupModel } from './model'

export const xAmzTargetAwswafRegional20161128Listactivatedrulesinrulegroup = new Elysia()
  .model({
    ActivatedRule: ActivatedRuleSchema,
    ActivatedRules: ActivatedRulesSchema,
    ExcludedRule: ExcludedRuleSchema,
    ExcludedRules: ExcludedRulesSchema,
    ListActivatedRulesInRuleGroupRequest: ListActivatedRulesInRuleGroupRequestSchema,
    ListActivatedRulesInRuleGroupResponse: ListActivatedRulesInRuleGroupResponseSchema,
    NextMarker: NextMarkerSchema,
    PaginationLimit: PaginationLimitSchema,
    ResourceId: ResourceIdSchema,
    RulePriority: RulePrioritySchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
    WafAction: WafActionSchema,
    WafActionType: WafActionTypeSchema,
    WafOverrideAction: WafOverrideActionSchema,
    WafOverrideActionType: WafOverrideActionTypeSchema,
    WafRuleType: WafRuleTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSWAF_Regional_20161128.ListActivatedRulesInRuleGroup',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwswafRegional20161128ListactivatedrulesinrulegroupModel.ListActivatedRulesInRuleGroupHeaders,
      body: 'ListActivatedRulesInRuleGroupRequest',
      response: {
        200: 'ListActivatedRulesInRuleGroupResponse',
        480: 'WAFInternalErrorException',
        481: 'WAFNonexistentItemException',
        482: 'WAFInvalidParameterException',
      },
      detail: {
        tags: [],
        description:
          '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns an array of <a>ActivatedRule</a> objects.</p>',
        operationId: 'ListActivatedRulesInRuleGroup',
      },
    },
  )
