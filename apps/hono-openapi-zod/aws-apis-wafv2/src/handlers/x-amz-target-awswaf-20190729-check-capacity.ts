import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFUnavailableEntityExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  CheckCapacityResponseSchema,
  CheckCapacityRequestSchema,
  WAFLimitsExceededExceptionSchema,
  WAFInvalidResourceExceptionSchema,
  WAFSubscriptionNotFoundExceptionSchema,
  WAFExpiredManagedRuleGroupVersionExceptionSchema,
} from '../components'

export const xAmzTargetAwswaf20190729CheckCapacityHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.CheckCapacity',
  describeRoute({
    operationId: 'CheckCapacity',
    description:
      '<p>Returns the web ACL capacity unit (WCU) requirements for a specified scope and set of rules. You can use this to check the capacity requirements for the rules you want to use in a <a>RuleGroup</a> or <a>WebACL</a>. </p> <p>WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan their web ACL WCU usage when they use a rule group. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html">WAF web ACL capacity units (WCU)</a> in the <i>WAF Developer Guide</i>. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CheckCapacityResponseSchema) } },
      },
      '480': {
        description: 'WAFInternalErrorException',
        content: { 'application/json': { schema: resolver(WAFInternalErrorExceptionSchema) } },
      },
      '481': {
        description: 'WAFInvalidParameterException',
        content: { 'application/json': { schema: resolver(WAFInvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'WAFNonexistentItemException',
        content: { 'application/json': { schema: resolver(WAFNonexistentItemExceptionSchema) } },
      },
      '483': {
        description: 'WAFLimitsExceededException',
        content: { 'application/json': { schema: resolver(WAFLimitsExceededExceptionSchema) } },
      },
      '484': {
        description: 'WAFInvalidResourceException',
        content: { 'application/json': { schema: resolver(WAFInvalidResourceExceptionSchema) } },
      },
      '485': {
        description: 'WAFUnavailableEntityException',
        content: { 'application/json': { schema: resolver(WAFUnavailableEntityExceptionSchema) } },
      },
      '486': {
        description: 'WAFSubscriptionNotFoundException',
        content: {
          'application/json': { schema: resolver(WAFSubscriptionNotFoundExceptionSchema) },
        },
      },
      '487': {
        description: 'WAFExpiredManagedRuleGroupVersionException',
        content: {
          'application/json': {
            schema: resolver(WAFExpiredManagedRuleGroupVersionExceptionSchema),
          },
        },
      },
      '488': {
        description: 'WAFInvalidOperationException',
        content: { 'application/json': { schema: resolver(WAFInvalidOperationExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSWAF_20190729.CheckCapacity'),
    }),
  ),
  validator('json', CheckCapacityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
