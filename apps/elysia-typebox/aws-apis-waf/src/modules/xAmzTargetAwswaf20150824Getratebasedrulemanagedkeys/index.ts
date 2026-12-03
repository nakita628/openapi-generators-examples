import { Elysia } from 'elysia'
import {
  GetRateBasedRuleManagedKeysRequestSchema,
  GetRateBasedRuleManagedKeysResponseSchema,
  ManagedKeySchema,
  ManagedKeysSchema,
  NextMarkerSchema,
  ResourceIdSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidAccountExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20150824GetratebasedrulemanagedkeysModel } from './model'

export const xAmzTargetAwswaf20150824Getratebasedrulemanagedkeys = new Elysia()
  .model({
    GetRateBasedRuleManagedKeysRequest: GetRateBasedRuleManagedKeysRequestSchema,
    GetRateBasedRuleManagedKeysResponse: GetRateBasedRuleManagedKeysResponseSchema,
    ManagedKey: ManagedKeySchema,
    ManagedKeys: ManagedKeysSchema,
    NextMarker: NextMarkerSchema,
    ResourceId: ResourceIdSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidAccountException: WAFInvalidAccountExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwswaf20150824GetratebasedrulemanagedkeysModel.GetRateBasedRuleManagedKeysHeaders,
    body: 'GetRateBasedRuleManagedKeysRequest',
    response: {
      200: 'GetRateBasedRuleManagedKeysResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFInvalidAccountException',
      482: 'WAFNonexistentItemException',
      483: 'WAFInvalidParameterException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns an array of IP addresses currently being blocked by the <a>RateBasedRule</a> that is specified by the <code>RuleId</code>. The maximum number of managed keys that will be blocked is 10,000. If more than 10,000 addresses exceed the rate limit, the 10,000 addresses with the highest rates will be blocked.</p>',
      operationId: 'GetRateBasedRuleManagedKeys',
    },
  })
