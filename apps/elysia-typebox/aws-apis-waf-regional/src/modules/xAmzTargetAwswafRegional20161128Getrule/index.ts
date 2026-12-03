import { Elysia } from 'elysia'
import {
  GetRuleRequestSchema,
  GetRuleResponseSchema,
  MetricNameSchema,
  NegatedSchema,
  PredicateSchema,
  PredicateTypeSchema,
  PredicatesSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  RuleSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswafRegional20161128GetruleModel } from './model'

export const xAmzTargetAwswafRegional20161128Getrule = new Elysia()
  .model({
    GetRuleRequest: GetRuleRequestSchema,
    GetRuleResponse: GetRuleResponseSchema,
    MetricName: MetricNameSchema,
    Negated: NegatedSchema,
    Predicate: PredicateSchema,
    PredicateType: PredicateTypeSchema,
    Predicates: PredicatesSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    Rule: RuleSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_Regional_20161128.GetRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswafRegional20161128GetruleModel.GetRuleHeaders,
    body: 'GetRuleRequest',
    response: {
      200: 'GetRuleResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidAccountException',
      482: 'WAFNonexistentItemException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns the <a>Rule</a> that is specified by the <code>RuleId</code> that you included in the <code>GetRule</code> request.</p>',
      operationId: 'GetRule',
    },
  })
