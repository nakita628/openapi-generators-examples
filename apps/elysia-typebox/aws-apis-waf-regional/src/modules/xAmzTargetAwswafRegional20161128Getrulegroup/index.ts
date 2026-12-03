import { Elysia } from 'elysia'
import {
  GetRuleGroupRequestSchema,
  GetRuleGroupResponseSchema,
  MetricNameSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  RuleGroupSchema,
  WAFInternalErrorExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128GetrulegroupModel } from './model'

export const xAmzTargetAwswafRegional20161128Getrulegroup = new Elysia()
  .model({
    GetRuleGroupRequest: GetRuleGroupRequestSchema,
    GetRuleGroupResponse: GetRuleGroupResponseSchema,
    MetricName: MetricNameSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    RuleGroup: RuleGroupSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.GetRuleGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128GetrulegroupModel.GetRuleGroupHeaders,
    body: 'GetRuleGroupRequest',
    response: {
      200: 'GetRuleGroupResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFNonexistentItemException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns the <a>RuleGroup</a> that is specified by the <code>RuleGroupId</code> that you included in the <code>GetRuleGroup</code> request.</p> <p>To view the rules in a rule group, use <a>ListActivatedRulesInRuleGroup</a>.</p>',
      operationId: 'GetRuleGroup',
    },
  })
