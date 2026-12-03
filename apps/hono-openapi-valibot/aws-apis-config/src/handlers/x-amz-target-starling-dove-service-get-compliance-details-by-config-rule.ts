import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterValueExceptionSchema,
  NoSuchConfigRuleExceptionSchema,
  InvalidNextTokenExceptionSchema,
  GetComplianceDetailsByConfigRuleResponseSchema,
  GetComplianceDetailsByConfigRuleRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceGetComplianceDetailsByConfigRuleHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByConfigRule',
  describeRoute({
    operationId: 'GetComplianceDetailsByConfigRule',
    description:
      'Returns the evaluation results for the specified Config rule. The results indicate which Amazon Web Services resources were evaluated by the rule, when each resource was last evaluated, and whether each resource complies with the rule.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetComplianceDetailsByConfigRuleResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '481': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '482': {
        description: 'NoSuchConfigRuleException',
        content: { 'application/json': { schema: resolver(NoSuchConfigRuleExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ Limit: v.string(), NextToken: v.string() }))),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StarlingDoveService.GetComplianceDetailsByConfigRule'),
    }),
  ),
  validator('json', GetComplianceDetailsByConfigRuleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
