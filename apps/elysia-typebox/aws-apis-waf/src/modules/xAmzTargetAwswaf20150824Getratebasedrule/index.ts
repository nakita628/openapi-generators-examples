import { Elysia } from 'elysia'
import {
  GetRateBasedRuleRequestSchema,
  GetRateBasedRuleResponseSchema,
  MetricNameSchema,
  NegatedSchema,
  PredicateSchema,
  PredicateTypeSchema,
  PredicatesSchema,
  RateBasedRuleSchema,
  RateKeySchema,
  RateLimitSchema,
  ResourceIdSchema,
  ResourceNameSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20150824GetratebasedruleModel } from './model'

export const xAmzTargetAwswaf20150824Getratebasedrule = new Elysia()
  .model({
    GetRateBasedRuleRequest: GetRateBasedRuleRequestSchema,
    GetRateBasedRuleResponse: GetRateBasedRuleResponseSchema,
    MetricName: MetricNameSchema,
    Negated: NegatedSchema,
    Predicate: PredicateSchema,
    PredicateType: PredicateTypeSchema,
    Predicates: PredicatesSchema,
    RateBasedRule: RateBasedRuleSchema,
    RateKey: RateKeySchema,
    RateLimit: RateLimitSchema,
    ResourceId: ResourceIdSchema,
    ResourceName: ResourceNameSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwswaf20150824GetratebasedruleModel.GetRateBasedRuleHeaders,
    body: 'GetRateBasedRuleRequest',
    response: {
      200: 'GetRateBasedRuleResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidAccountException',
      482: 'WAFNonexistentItemException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns the <a>RateBasedRule</a> that is specified by the <code>RuleId</code> that you included in the <code>GetRateBasedRule</code> request.</p>',
      operationId: 'GetRateBasedRule',
    },
  })
